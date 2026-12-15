function mergeIntervals(intervals) {
  if (intervals.length === 0) return []
  const sorted = [...intervals].sort((a, b) => a[0] - b[0])
  const res = [sorted[0].slice()]
  for (let i = 1; i < sorted.length; i++) {
    const last = res[res.length - 1]
    const curr = sorted[i]
    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1])
    } else {
      res.push(curr.slice())
    }
  }
  return res
}
