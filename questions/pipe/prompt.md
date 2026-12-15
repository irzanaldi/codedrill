Implement `pipe(...fns)`.

Like `compose`, but applies the functions **left to right** — the first function runs first.

```js
const f = pipe(
  (x) => x + 1,
  (x) => x * 2,
)
f(5) // 12  -> (5 + 1) * 2
```

- `pipe()` with no functions returns its input unchanged.
