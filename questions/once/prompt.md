Implement `once(fn)`.

Return a function that invokes `fn` **at most once**. Every later call returns the result of that first invocation without calling `fn` again.

```js
let runs = 0
const init = once(() => { runs++; return 'ready' })
init() // 'ready', runs === 1
init() // 'ready', runs === 1
```

- `this` and arguments from the first call are forwarded to `fn`.
