import assert from 'node:assert/strict'
import {createTracker} from '../lib/tracker.js'
import {createHarnessReader,historyContext,measureTree} from '../lib/harness-timeline.js'
import {buildProgressObservation} from '../lib/progress-observation.js'
import {localProgress} from '../lib/local-progress.js'
const task=(id,parent,status,timeShare,done=[0,1],priority=null)=>({id,parent,title:id,status,timeShare,done,priority})
const tree={id:'current',title:'private task title',tasks:[
  task('done',null,'done',2,[1,1]),task('group',null,'pending',3),
  task('review','group','active',2,[1,2],'P0'),task('test','group','blocked',1),
  task('removed',null,'retired',200),
]}
tree.tasks[2].history=[{previousProgress:.25,progress:.5}]
const result=measureTree(tree)
assert.equal(result.focus.delta,25)
assert.equal(result.total,3)
assert.equal(result.done,1)
assert.equal(result.blocked,1)
assert.equal(result.focus.id,'review')
assert.equal(Math.round(result.percent*100),60)
assert.equal(result.rows[1].status,'active')
assert.equal(measureTree({tasks:[task('a','b','active',1),task('b','a','active',1)]}),null)
assert.equal(measureTree({tasks:[task('a',null,'active',1,[1,0])]}),null)
assert.equal(measureTree({tasks:[task('a',null,'retired',1)]}),null)
assert.equal(measureTree({tasks:[task('a',null,'active',1,[1,1])]}).percent,.9999)
const many=measureTree({tasks:Array.from({length:120},(_,i)=>task('row'+i,null,i===100?'paused':'done',1))})
assert.equal(many.rows.length,80)
assert.equal(many.omitted,40)
assert.equal(many.paused,1)
assert.equal(many.issues[0].id,'row100')
assert.equal(historyContext({timeline:{tree:many}}).timeline.tree.omitted,104)
const timeline={trees:[{...tree,id:'other'},tree],activeTreeId:'current',
  annotations:[{target:{tree:'current'},text:'private discussion'},{target:{tree:'other'}}],
  reports:[{id:'r',source:'model',end:123,summary:{progress:['private report'],userActions:['sign'],uncertainties:[]}}]}
const values={timeline,goal:{goal:{phase:'active',objective:'private objective',maxGoalRounds:10},roundsStarted:3}}
const session={id:'s',header:{},snapshotEvents:()=>[]}
let snapshot={values},live=session
const handlers={},records=new Map()
const services={sessions:{list:()=>[live],get:id=>live.id===id?live:undefined},
  sessionProjections:{getProjections(subject,keys){
    assert.equal(subject,live)
    assert.deepEqual(keys,['timeline','goal'])
    return snapshot
  }}}
const ctx={get:key=>services[key],on:(name,fn)=>{handlers[name]=fn;return()=>delete handlers[name]}}
const read=createHarnessReader(ctx)
assert.equal(read(session).timeline.pending,1)
assert.equal(read(session).objective.rounds,3)
assert.equal(read(session).timeline.report.actions[0],'sign')
assert.doesNotMatch(JSON.stringify(read(session)),/private discussion/)
const tracker=createTracker(ctx,{captureTranscript:false,persistence:{load:()=>null,
  loadTurn:(id,turn)=>records.get(turn),save:(id,r)=>records.set(r.turn,r)}})
let seq=0
function send(type,data){handlers['session/event'](live,{type,data,seq:seq++,time:Date.now()})}
send('turn/start',{turn:1})
send('tool/call',{callId:'a',name:'bash',arguments:{command:'npm test'}})
send('tool/result',{message:{toolCallId:'a',content:[]}})
assert.equal(tracker.snapshot('s').lastTool.label,'npm test')
send('tool/call',{callId:'b',name:'cua',arguments:{method:'typeText',params:{text:'secret input'}}})
send('tool/result',{message:{toolCallId:'b',content:[]}})
let view=tracker.snapshot('s')
assert.equal(view.lastTool.label,'typeText')
assert.equal(view.activity.length,2)
assert.doesNotMatch(JSON.stringify(view),/secret input/)
const observation=buildProgressObservation(view)
assert.match(observation,/project_tree_not_turn/)
assert.doesNotMatch(observation,/private report|private discussion|private objective|private task title/)
send('turn/end',{turn:1,reason:{kind:'completed'}})
assert.equal(localProgress(tracker.snapshot('s')).percent,1)
assert.equal(tracker.snapshot('s').timeline.tree.done,1)
assert.doesNotMatch(JSON.stringify(records.get(1)),/private report/)
snapshot={values:{timeline:{trees:[],activeTreeId:null,reports:[],annotations:[]}}}
send('turn/start',{turn:2})
assert.equal(tracker.snapshot('s').timeline,null)
assert.equal(tracker.snapshot('s',{turn:1}).timeline.tree.id,'current')
assert.equal(tracker.snapshot('s').activity.length,0)
send('todo/write',{todos:[{content:'fallback',status:'in_progress'}]})
assert.equal(tracker.snapshot('s').plan.total,1)
send('turn/end',{turn:2,reason:{kind:'blocked'}})
assert.equal(tracker.snapshot('s').endReason,'blocked')
assert.notEqual(localProgress(tracker.snapshot('s')).percent,1)
live={...session,snapshotEvents:()=>[{type:'turn/start',seq:seq++,data:{turn:3},time:Date.now()},
  {type:'turn/end',seq:seq++,data:{turn:3,reason:{kind:'error'}},time:Date.now()}]}
assert.equal(tracker.snapshot('s').endReason,'error')
const inherited=[{type:'turn/start',seq:0,data:{turn:8},time:Date.now()}]
for(const origin of ['side','rewind','subagent']){
  live={id:origin,header:{origin,parentSession:'s'},inheritedEventCount:1,snapshotEvents:()=>inherited}
  assert.equal(tracker.snapshot(origin).turn,0)
}
snapshot={values,meta:{timeline:{error:true}}}
assert.equal(read(live).timeline,null)
services.sessionProjections.getProjections=()=>{throw Error('released')}
assert.deepEqual(read(live),{})
delete services.sessionProjections
assert.equal(read(live).timeline,null)
tracker.dispose()
console.log('Harness 0.3 projections, weighting, privacy, history, forks, restart, CUA and Bash passed')
