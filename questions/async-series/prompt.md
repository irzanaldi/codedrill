Implement `series(tasks)`.

`tasks` is an array of functions, each returning a promise. Run them **one at a time, in order** — each task starts only after the previous one resolves. Resolve with an array of the results, in order.

```js
const tasks = [() => Promise.resolve(1), () => Promise.resolve(2)]
await series(tasks) // [1, 2]
```

The key difference from `Promise.all`: tasks run sequentially, not concurrently.
