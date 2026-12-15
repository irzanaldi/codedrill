function defaults(obj, defs) {
  const out = { ...obj }
  for (const key of Object.keys(defs)) {
    if (!(key in out)) out[key] = defs[key]
  }
  return out
}
