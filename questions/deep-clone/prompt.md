Implement `deepClone(value)` that returns a deep copy of `value`.

Nested objects and arrays must be copied recursively, so mutating the clone never affects the original.

```js
const src = { a: 1, b: { c: [2, 3] } }
const copy = deepClone(src)
copy.b.c.push(4)
// src.b.c is still [2, 3]
```

- Primitives (number, string, boolean, `null`, `undefined`) are returned as-is.
- Handle plain objects and arrays. (Dates, Maps, functions, circular refs are out of scope.)
- `JSON.parse(JSON.stringify(x))` is a tempting shortcut but loses `undefined`, functions, and more — implement the recursion yourself.
