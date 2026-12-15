Implement `curry(fn)`.

Return a curried version of `fn`. It can receive arguments one at a time, in groups, or all at once. Once enough arguments have been supplied to match `fn`'s arity (`fn.length`), `fn` is invoked.

```js
const sum = (a, b, c) => a + b + c
const curried = curry(sum)

curried(1)(2)(3) // 6
curried(1, 2)(3) // 6
curried(1, 2, 3) // 6
```

> Use `fn.length` to know how many arguments the original function expects.
