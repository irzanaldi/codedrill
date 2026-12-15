function memoizeAsync(fn) {
  const cache = new Map()
  return function (...args) {
    const key = JSON.stringify(args)
    if (cache.has(key)) return cache.get(key)
    const promise = Promise.resolve(fn.apply(this, args))
    cache.set(key, promise)
    return promise
  }
}
