Implement `memoizeAsync(fn)` where `fn` returns a promise.

Cache by arguments: calling with the same arguments returns the **same cached promise** instead of invoking `fn` again.

```js
let calls = 0
const load = memoizeAsync(async (id) => { calls++; return id * 2 })
await load(2) // 4, calls === 1
await load(2) // 4, calls === 1 (cached)
await load(3) // 6, calls === 2
```

- Assume arguments are JSON-serializable.
