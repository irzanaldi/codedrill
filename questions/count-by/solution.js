function countBy(arr, fn) {
  const out = {}
  for (const item of arr) {
    const key = fn(item)
    out[key] = (out[key] || 0) + 1
  }
  return out
}
