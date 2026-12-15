Implement `partial(fn, ...preset)` that returns a new function with the first arguments already filled in. Calling it appends the remaining arguments.

```js
const add = (a, b, c) => a + b + c
partial(add, 1)(2, 3) // 6
partial(add, 1, 2)(3) // 6
partial(add)(1, 2, 3) // 6
```

> Capture the preset args in a closure, then spread them before the new ones.
