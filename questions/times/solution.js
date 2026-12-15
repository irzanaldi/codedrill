function times(n, fn) {
  const out = []
  for (let i = 0; i < n; i++) out.push(fn(i))
  return out
}
