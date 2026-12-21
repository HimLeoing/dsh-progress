import assert from 'node:assert/strict'
import {createTracker} from '../lib/tracker.js'
import {createTaskEta} from '../lib/task-eta.js'
import {localProgress} from '../lib/local-progress.js'
import {localWorkFacts} from '../lib/local-work-evidence.js'
const session={id:'a',header:{},snapshotEvents:()=>[]}
const listeners={}
const tracker=createTracker({get:k=>k==='sessions'?{get:()=>session,list:()=>[session]}:undefined,
 on:(k,fn)=>{listeners[k]=fn;return()=>{}}},{captureTranscript:false})
let seq=0
const event=(type,data)=>listeners['session/event'](session,{type,data,seq:seq++,time:Date.now()})
const start=(name,args)=>{const callId=String(seq);event('tool/call',{name,arguments:args,callId});return callId}
const end=(toolCallId,text='')=>event('tool/result',{message:{toolCallId,content:[{type:'text',text}]}})
const run=(command,text='',cwd='a')=>end(start('bash',{command,cwd}),text)
const write=content=>end(start('write',{file_path:'app.js',content}))
const snapshot=()=>tracker.snapshot('a')
const audit=()=>snapshot().audit
const eta=createTaskEta()
const estimate=()=>eta.display(snapshot(),localProgress(snapshot()))
event('turn/start',{turn:1})
const before=localProgress(snapshot()).percent
for(const name of ['timeline_tree','timeline_tasks','timeline_pull','timeline_read','timeline_reply'])end(start(name,{}))
assert.equal(localProgress(snapshot()).percent,before)
for(const command of ['npm install jest','node -e "npm test"','echo npm test','npm test || true','npm test | cat','npm test --dry-run','node --check app.js'])
 assert.ok(!localWorkFacts('bash',{command}).checkKey,command)
write('initial')
write('initial')
assert.equal(audit().changes,1)
run('npm test','[exit code: 1]')
assert.equal(audit().failed,1)
assert.equal(estimate().etaHeld,true)
run('npm test','# pass 18','b')
assert.equal(audit().failed,1)
assert.equal(snapshot().localEvidence.root.verified,-1)
run('npm test','# pass 18')
assert.equal(audit().retries,1)
assert.equal(audit().passed,2)
assert.ok(estimate().remainingMs>0)
const verified = localProgress(snapshot()).percent
run('npm test','# pass 18')
assert.equal(localProgress(snapshot()).percent,verified,'same test without edits must not generate progress')
const id=start('bash',{command:'npm test',cwd:'a'})
write('changed')
end(id,'# pass 18')
assert.equal(audit().pending,2)
assert.equal(audit().passed,0)
assert.equal(snapshot().localEvidence.root.verified,-1)
assert.equal(estimate().remainingMs,null)
run('npm test','# pass 0')
assert.equal(audit().pending,2)
event('turn/start',{turn:2})
assert.equal(audit(),undefined)
const todos=[{content:'A',status:'in_progress'},{content:'B',status:'pending'}]
event('todo/write',{todos})
for(let i=0;i<3;i++){write(String(i));event('todo/write',{todos})}
run('npm test','# pass 4')
assert.equal(audit().unchanged,3)
assert.equal(estimate().etaHeld,true)
assert.equal(snapshot().plan.done,0)
event('todo/write',{todos:[{content:'A',status:'completed'},{content:'B',status:'in_progress'}]})
assert.equal(audit().unchanged,0)
tracker.dispose()
console.log('Turn audit passed: plan edits, independent checks, retries, concurrent changes, ETA and stale checklist')
