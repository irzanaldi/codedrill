Implement `retry(fn, attempts)`.

`fn` is a function that returns a promise. Call it; if the promise rejects, call it again, up to `attempts` **total** tries. Resolve with the first success. If every attempt fails, reject with the **last** error.

```js
let n = 0
const flaky = () => (++n < 3 ? Promise.reject('fail') : Promise.resolve('ok'))
await retry(flaky, 3) // 'ok'  (succeeds on the 3rd try)
```
