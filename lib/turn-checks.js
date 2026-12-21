// Audit observed checks independently of the plan, projected tree and model.
// Each fingerprint describes one command in one directory, never its output.
export function newChecks() {
  return {revision:0, editsSincePlan:0, runs:new Map(), overflow:false, retries:0}
}

export function recordCheck(state, tool, status, changed, at, grade) {
  if (changed) {
    state.revision++
    state.editsSincePlan++
  }
  const key = tool.localWork?.checkKey
  if (!key || !['failed','completed'].includes(status)) return grade
  const previous = state.runs.get(key)
  // A test already in flight during an edit cannot certify that edit.
  const stale = tool.revision !== state.revision
  const passed = status === 'completed' && !stale && grade >= 2
  if (!previous && state.runs.size >= 64) {
    state.overflow = true
    return 0
  }
  if (previous?.failed && passed) state.retries++
  state.runs.set(key, {revision:tool.revision, at, passed,
    failed:status === 'failed' || (!passed && !!previous?.failed)})
  // A different passing suite must not cancel an unresolved failure.
  return passed && ![...state.runs.values()].some(row=>row.failed) && !state.overflow ? grade : 0
}

export function checkSummary(state, plan) {
  let passed=0, failed=0, pending=0, latest=0
  for (const row of state.runs.values()) {
    if(row.failed) failed++
    else if(row.passed && row.revision === state.revision) passed++
    else pending++
    latest=Math.max(latest,row.at)
  }
  const unchanged = state.editsSincePlan >= 3 && plan?.some(item=>item.status==='pending') &&
    plan.some(item=>item.status==='in_progress') && passed>0
  if (!state.revision && !state.runs.size && !state.overflow) return undefined
  return {changes:state.revision, passed, failed, pending, retries:state.retries,
    latest, overflow:state.overflow, unchanged:unchanged ? state.editsSincePlan : 0}
}
