function omit(obj, keys) {
  const drop = new Set(keys)
  const out = {}
  for (const key of Object.keys(obj)) {
    if (!drop.has(key)) out[key] = obj[key]
  }
  return out
}
