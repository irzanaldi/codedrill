Implement `all(promises)` — your own `Promise.all`.

Return a promise that:

- resolves to an array of the resolved values, in the **same order** as the input (not completion order);
- rejects as soon as **any** input rejects, with that reason;
- resolves to `[]` for an empty array.

```js
await all([Promise.resolve(1), Promise.resolve(2)]) // [1, 2]
await all([])                                       // []
```

Non-promise values should be treated as already-resolved (wrap with `Promise.resolve`).
