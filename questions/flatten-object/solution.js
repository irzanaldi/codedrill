function flattenObject(obj, prefix = '') {
  const out = {}
  for (const key of Object.keys(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    const value = obj[key]
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(out, flattenObject(value, path))
    } else {
      out[path] = value
    }
  }
  return out
}
