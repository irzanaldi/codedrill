function get(obj, path, defaultValue) {
  const keys = path.split('.')
  let current = obj
  for (const key of keys) {
    if (current == null) return defaultValue
    current = current[key]
  }
  return current === undefined ? defaultValue : current
}
