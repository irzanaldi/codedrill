Implement `compose(...fns)`.

Return a function that applies the given functions **right to left** — the rightmost runs first, and its result is passed up the chain.

```js
const f = compose(
  (x) => x + 1,
  (x) => x * 2,
)
f(5) // 11  -> (5 * 2) + 1
```

- `compose()` with no functions returns its input unchanged (identity).
