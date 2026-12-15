function groupBy(arr, fn) {
  const out = {}
  for (const item of arr) {
    const key = fn(item)
    if (!out[key]) out[key] = []
    out[key].push(item)
  }
  return out
}
