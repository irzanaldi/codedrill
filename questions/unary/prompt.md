Implement `unary(fn)` that returns a function accepting only a single argument, ignoring the rest. Classic use: fixing `['1','2','3'].map(parseInt)`.

```js
const fn = (a, b) => [a, b]
unary(fn)(1, 2) // [1, undefined]

['1', '2', '3'].map(unary(parseInt)) // [1, 2, 3]
```

> `map` passes `(value, index, array)` — `parseInt` reads that index as a radix, so dropping the extra args fixes it.
