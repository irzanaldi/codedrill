Implement `race(promises)` — your own `Promise.race`.

Return a promise that settles the **same way** (resolve or reject) as the first input promise to settle.

```js
await race([Promise.resolve('a'), Promise.resolve('b')]) // 'a'
// if the first to settle rejects, race rejects with that reason
```
