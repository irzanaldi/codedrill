function merge(a, b) {
  const isPlain = (v) => v && typeof v === 'object' && !Array.isArray(v)
  const out = { ...a }
  for (const key of Object.keys(b)) {
    if (isPlain(out[key]) && isPlain(b[key])) {
      out[key] = merge(out[key], b[key])
    } else {
      out[key] = b[key]
    }
  }
  return out
}
