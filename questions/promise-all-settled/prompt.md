Implement `allSettled(promises)` — your own `Promise.allSettled`.

It **never rejects**. It resolves to an array (in input order) describing each outcome:

- fulfilled → `{ status: 'fulfilled', value }`
- rejected → `{ status: 'rejected', reason }`

```js
await allSettled([Promise.resolve(1), Promise.reject('e')])
// [ { status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'e' } ]
```
