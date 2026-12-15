Implement `mapValues(obj, fn)` that returns a new object with the same keys, where each value is `fn(value, key)`.

```js
mapValues({ a: 1, b: 2 }, (v) => v * 2)      // { a: 2, b: 4 }
mapValues({ x: 'a' }, (v) => v.toUpperCase()) // { x: 'A' }
mapValues({}, (v) => v)                        // {}
```

> Don't mutate the input — build and return a fresh object.
