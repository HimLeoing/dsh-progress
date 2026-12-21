/** The anchors below are measured on the 704 × 804 capture of the sales report. */
import fs from 'node:fs/promises'
import sharp from 'sharp'
const assets = new URL('../docs/assets/', import.meta.url)
const panel = await fs.readFile(new URL('panel-dark.png',assets))
const {width,height} = await sharp(panel).metadata()
if (width!==704 || height!==804) throw Error('Measure callouts again for this capture')
const gold='#dfb95b', paper='#fbf5eb', muted='#ccc2b3'
function label(x,y,copy,size=24,color=muted,weight=400) {
  return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}">${copy}</text>`
}
async function save(name,w,h,content) {
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" rx="32" fill="#171614"/><g font-family="Helvetica Neue, PingFang SC, Arial, sans-serif">${content}</g></svg>\n`
  await fs.writeFile(new URL(name+'.svg',assets),svg)
  await sharp(Buffer.from(svg),{density:144}).png().toFile(new URL(name+'.png',assets).pathname)
}
for(const lang of ['zh','en']){
  const tr=(zh,en)=>lang==='zh'?zh:en
  const callouts=[
    [false,54,80, tr('本轮进度','This turn'),tr('跟随本轮执行更新','Tracks work this turn')],
    [false,184,205,tr('最近操作','Last action'),tr('工具结果和实际用时','Tool result and time')],
    [false,246,337,tr('检查结果','Checks'),tr('查看通过或待复核项','Passes and rechecks')],
    [false,360,485,tr('计划参考','Plan'),tr('按权重汇总跨轮进展','Weighted across turns')],
    [true,52,80,tr('AI 辅助','AI assistance'),tr('随时切换评估方式','Switch during a run')],
    [true,80,212,tr('任务详情','Task details'),tr('查看清单、曲线和费用','Tasks, trend and cost')],
    [true,458,450,tr('布局切换','Team layout'),tr('卡片和紧凑列表切换','Choose cards or a list')],
    [true,638,633,tr('子代理','Subagents'),tr('各自的进度和用时','Individual progress')]
  ]
  let html=`<image href="data:image/png;base64,${panel.toString('base64')}" x="438" y="48" width="624" height="713"/>`
  for(const [i,[right,sy,y,title,desc]] of callouts.entries()){
    const x=right?1146:42,ax=right?1118:370,join=right?1092:404
    const tx=[459,458,457,457,902,948,1043,1044][i],ty=48+sy*624/704
    const line=i===4?`M1118 80 H1092 V22 H902 V70`:i===5?`M1118 212 H1078 V121 H948 V111`:`M${ax} ${y} H${join} V${ty} H${tx}`
    html+=`<path d="${line}" stroke="${gold}" stroke-width="2" fill="none"/><circle cx="${tx}" cy="${i===4?70:i===5?111:ty}" r="5" fill="${gold}"/>`
    html+=label(x,y+7,String(i+1).padStart(2,'0'),24,gold,600)+label(x+50,y+8,title,30,paper,600)+label(x,y+52,desc,24)
  }
  await save('annotated-panel-'+lang,1500,810,html)
  const stages=tr([
    ['执行记录','操作、产物与检查结果','清单权重和子代理状态'],
    ['本轮估算','本地估算或 AI 辅助','主任务和分工分别跟踪'],
    ['面板展示','当前工作与剩余时间','复测状态和独立进度']
  ],[
    ['Evidence','Actions, outputs and tests','Tasks and subagent state'],
    ['Estimation','Local or AI assisted','Lead and team progress'],
    ['Panel','Current work and ETA','Checks and subagents']
  ])
  const boxes=stages.map(([title,a,b],i)=>{
    const x=34+i*393
    return `<rect x="${x}" y="32" width="344" height="172" rx="18" fill="#27231e" stroke="#4e473b"/>`+
      label(x+22,83,'0'+(i+1),21,gold,600)+label(x+68,84,title,27,paper,600)+
      label(x+22,134,a,21)+label(x+22,169,b,21)+(i<2?label(x+353,128,'→',28,gold):'')
  }).join('')
  await save('how-it-works-'+lang,1200,302,boxes+label(40,262,tr('计划参考','Plan'),22,gold,600)+label(177,262,tr('单独读取时间线任务树，按工作量汇总跨轮进度。','The timeline tree tracks weighted progress across turns separately.'),22))
}
