function zip(a, b) {
  const len = Math.min(a.length, b.length)
  const out = []
  for (let i = 0; i < len; i++) out.push([a[i], b[i]])
  return out
}
