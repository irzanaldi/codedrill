Implement `any(promises)` — like `Promise.any`.

Resolve with the value of the **first promise that fulfills**. If **every** promise rejects, reject with an **array of the rejection reasons**, in input order.

```js
await any([Promise.reject('a'), Promise.resolve('b')]) // 'b'
// all reject -> rejects with ['a', 'b', ...]
```

> (The real `Promise.any` rejects with an `AggregateError`; here we simplify to a plain array of reasons.)
