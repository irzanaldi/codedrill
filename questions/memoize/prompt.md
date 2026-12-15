Implement `memoize(fn)` that returns a memoized version of `fn`.

For a given set of arguments, `fn` runs **once**; later calls with the same arguments return the cached result without recomputing.

```js
let runs = 0
const slow = memoize((n) => { runs++; return n * 2 })
slow(2) // 4, runs === 1
slow(2) // 4, runs === 1 (cached)
slow(3) // 6, runs === 2
```

- Assume arguments are JSON-serializable (numbers, strings, booleans, arrays of those).
- Different arguments must map to different cache entries.
