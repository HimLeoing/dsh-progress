import assert from 'node:assert/strict'
import {createTracker} from '../lib/tracker.js'
import {workerProgress} from '../lib/worker-progress.js'
import {localProgress} from '../lib/local-progress.js'
import {taskOwner,planKey} from '../lib/weighted-progress.js'
import {createChildMetadata} from '../lib/child-metadata.js'
import {localWorkFacts} from '../lib/local-work-evidence.js'

const now=Date.now()
const make=(id,parentSession)=>({id,seq:0,header:{createdAt:now+1,origin:parentSession?'subagent':undefined,parentSession},snapshotEvents:()=>[]})
const parent=make('lead')
const workers=Array.from({length:8},(_,i)=>make('w'+i,parent.id))
const tasks=workers.map((w,i)=>({id:'task'+i,subject:'Build '+i,status:'in_progress',ownerId:w.id,ownerName:i?'lead/worker/'+i:undefined}))
const sessions=[parent,...workers],listeners={}
let reads=0
const services={sessions:{get:id=>sessions.find(s=>s.id===id),list:()=>sessions},agents:{get:id=>({id,status:'running'})},
 agentTeams:{listTasks:()=>{reads++;return tasks},listMembers:()=>[]}}
const tracker=createTracker({get:k=>services[k],on:(name,f)=>{listeners[name]=f;return()=>{}}},{captureTranscript:false,localProgress:true})
const emit=(s,type,data)=>listeners['session/event'](s,{seq:s.seq++,type,time:now,data})
function run(s,name,args){
 const subCallId=String(s.seq)
 emit(s,'tool/ptc-dispatch-start',{name,arguments:args,rootCallId:'root',subCallId})
 emit(s,'tool/ptc-dispatch',{subCallId,content:[]})
}
emit(parent,'turn/start',{turn:1})
for(const w of workers){
 emit(w,'turn/start',{turn:1})
 emit(w,'subagent/descriptor',{label:'Same display label'})
 run(w,'write',{path:'file.js',content:'code'})
}
const view=()=>tracker.snapshot(parent.id)
reads=0
const p=view()
assert.equal(reads,1,'one team board read per lead snapshot')
assert.equal(p.plan.coverage,'delegated')
assert.equal(p.children.length,8)
assert.equal(taskOwner({owner:'Same display label'},p.children),undefined)
assert.equal(taskOwner({ownerId:'missing',owner:p.children[0].label},p.children),undefined)
const children=p.children.map(c=>workerProgress(c,tracker.snapshot(c.id),p,{aiEnabled:false}))
for(const c of children){
 assert.equal(c.total,1)
 assert.equal(c.items[0].ownerId,c.id)
 assert.ok(c.display.percent>0)
 assert.equal(c.display.percent,c.localPercent)
}
const display=localProgress({...p,children})
assert.equal(display.local.breakdown.lead,0)
assert.ok(Math.abs(display.percent-display.local.breakdown.delegated*.7)<1e-8)
for(let i=1;i<=8;i++)run(parent,'bash',{command:'sleep '+i+'; wc -l output; ls; head output'})
assert.equal(localProgress(view()).percent,display.percent,'waiting does not add work')
assert.equal(localWorkFacts('bash',{command:'sleep 1 && npm run build'}).polling,false)
run(parent,'edit',{path:'main.js',new_string:'updated'})
const after=localProgress(view())
assert.ok(after.percent>display.percent)
assert.equal(after.local.breakdown.delegated,display.local.breakdown.delegated)
const before=view()
tasks[0].ownerId='w1'
const moved=view()
assert.notEqual(planKey(moved.plan.items),planKey(before.plan.items))
assert.ok(moved.evidenceRevision>before.evidenceRevision)
tracker.dispose()
const clocks=createChildMetadata({})
const offsets=[],events=[{seq:0,time:now,type:'turn/start'}]
const session={id:'test',seq:1,snapshotEvents:n=>{offsets.push(n);return events.slice(n)}}
clocks.live(session,now)
for(let i=0;i<50;i++)clocks.live(session,now)
events.push({seq:1,time:now+250,type:'turn/end'})
session.seq++
assert.equal(clocks.live(session,now).settledMs,250)
assert.deepEqual(offsets,[0,1])
clocks.dispose()
console.log('RC4 team ownership, eight workers, reassignments, passive polls and incremental event reads passed')
