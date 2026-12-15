function createLRU(capacity) {
  const cache = new Map()
  return {
    get(key) {
      if (!cache.has(key)) return -1
      const value = cache.get(key)
      cache.delete(key)
      cache.set(key, value)
      return value
    },
    put(key, value) {
      if (cache.has(key)) cache.delete(key)
      cache.set(key, value)
      if (cache.size > capacity) {
        const oldest = cache.keys().next().value
        cache.delete(oldest)
      }
    },
  }
}
