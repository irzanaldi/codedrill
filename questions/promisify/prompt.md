Implement `promisify(fn)`.

`fn` is a Node-style function whose last argument is a callback `(err, data)`. Return a new function that takes the same leading arguments and returns a **promise**:

- `cb(null, data)` → resolve with `data`
- `cb(err)` with a truthy `err` → reject with `err`

```js
const add = (a, b, cb) => cb(null, a + b)
const addAsync = promisify(add)
await addAsync(2, 3) // 5
```
