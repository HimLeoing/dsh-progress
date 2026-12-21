/** Read only public wire projections. Never request reports or change host plans. */
const clean = (value, max = 120) => typeof value === 'string' ? value.trim().slice(0, max) : ''
const statuses = ['active', 'blocked', 'paused', 'pending', 'done']
const rank = task => statuses.indexOf(task.status)
const priority = task => ['P0','P1','P2','P3'].includes(task.priority) ? task.priority : null

// Match Harness task-tree weighting. A group contributes its share once;
// completion counts describe leaves, not the number of nodes in the tree.
export function measureTree(tree) {
  if (!Array.isArray(tree?.tasks) || !tree.tasks.length || tree.tasks.length > 4096) return null
  const children = new Map(), ids = new Set()
  for (const task of tree.tasks) {
    if (task?.status === 'retired') continue
    if (!clean(task?.id) || ids.has(task.id) || rank(task) < 0 ||
        !Number.isFinite(task.timeShare) || task.timeShare <= 0) return null
    ids.add(task.id)
    const rows = children.get(task.parent) ?? []
    rows.push(task)
    children.set(task.parent, rows)
  }
  if (!ids.size) return null
  const rows = []
  function visit(parent, depth) {
    if (depth > 64) return null
    const siblings = children.get(parent)
    const max = Math.max(...siblings.map(task => task.timeShare))
    let weight = 0, sum = 0, status = 'done'
    for (const task of siblings) {
      const row = {id: task.id, title: clean(task.title), depth, priority: priority(task),
        status: task.status, group: children.has(task.id), percent: 0}
      rows.push(row)
      if (row.group) {
        const group = visit(task.id, depth + 1)
        if (!group) return null
        Object.assign(row, group)
      } else {
        const [done, total] = Array.isArray(task.done) ? task.done : []
        if (!Number.isFinite(done) || !Number.isFinite(total) || total <= 0 || done < 0 || done > total) return null
        row.percent = row.status === 'done' ? 1 : done / total
        const last = task.history?.at(-1)
        if (Number.isFinite(last?.previousProgress) && last.progress !== last.previousProgress) {
          row.delta = Math.round((last.progress - last.previousProgress) * 100)
        }
        if (['blocked','paused'].includes(row.status)) row.note = clean(task.note, 180)
      }
      if (rank(row) < statuses.indexOf(status)) status = row.status
      const share = task.timeShare / max
      sum += row.percent * share
      weight += share
    }
    return {status, percent: status === 'done' ? 1 : Math.min(.9999, sum / weight)}
  }
  if (!children.has(null)) return null
  const root = visit(null, 0)
  if (!root || rows.length !== ids.size) return null // orphan or disconnected cycle
  const leaves = rows.filter(row => !row.group)
  const focus = leaves.filter(row => row.status !== 'done').sort((a,b) =>
    rank(a) - rank(b) || (a.priority ?? 'P4').localeCompare(b.priority ?? 'P4'))[0]
  const count = status => leaves.filter(row => row.status === status).length
  return {...root, id: tree.id, title: clean(tree.title), total: leaves.length, done: count('done'),
    blocked: count('blocked'), paused: count('paused'), active: count('active'), focus,
    issues: leaves.filter(row=>row.status==='paused'||row.status==='blocked').slice(0,80),
    rows: rows.slice(0, 80), omitted: Math.max(0, rows.length - 80)}
}

function summarize(view) {
  const active = view.trees?.find(tree => tree.id === view.activeTreeId)
  const tree = active && measureTree(active)
  const report = view.reports?.filter(item => item.source === 'model' && item.summary)
    .reduce((last, item) => !last || item.end >= last.end ? item : last, null)
  const preview = list => Array.isArray(list) ? list.slice(0, 2).map(line => clean(line, 200)).filter(Boolean) : []
  const pending = view.annotations?.filter(note => !note.reply && !note.control?.outcome &&
    ((active && note.target?.tree === active.id) || (report && note.target?.report === report.id))).length ?? 0
  if (!tree && !report && !view.error) return null
  return {tree, pending, unavailable: Boolean(view.error), treeCount: view.trees?.length ?? 0,
    report: report ? {end: report.end, progress: preview(report.summary.progress),
      uncertainties: preview(report.summary.uncertainties), actions: preview(report.summary.userActions)} : null}
}

export function createHarnessReader(ctx) {
  const cache = new WeakMap()
  return session => {
    if (!session) return {}
    try {
      const snapshot = ctx.get('sessionProjections')?.getProjections?.(session, ['timeline', 'goal'])
      const view = snapshot?.values?.timeline
      let timeline = null
      if (view && !snapshot.meta?.timeline?.error) {
        if (!cache.has(view)) cache.set(view, summarize(view))
        timeline = cache.get(view)
      }
      const current = snapshot?.values?.goal
      const goal = current?.goal
      const objective = goal && !snapshot.meta?.goal?.error ? {
        phase: goal.phase, title: clean(goal.objective, 180), rounds: current.roundsStarted,
        limit: goal.maxGoalRounds, reason: clean(goal.blockedReason?.message, 180),
      } : null
      return {timeline, objective}
    } catch {
      // Older hosts, a released session or a broken optional projection.
      return {}
    }
  }
}

// History keeps a small immutable summary, never discussion or report bodies.
export function historyContext({timeline, objective} = {}) {
  const tree = timeline?.tree
  if (!tree && !objective) return undefined
  return {
    timeline: tree ? {tree: {...tree, issues: tree.issues.slice(0,16), rows: tree.rows.slice(0, 16),
      omitted: tree.omitted + Math.max(0, tree.rows.length - 16)}} : null,
    objective,
  }
}
