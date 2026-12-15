Implement `deepEqual(a, b)` that returns `true` when two values are **deeply** equal.

- Primitives are equal when strictly equal (`===`).
- Objects/arrays are equal when they have the same keys and each corresponding value is deeply equal.

```js
deepEqual(1, 1)                       // true
deepEqual({ a: { b: 1 } }, { a: { b: 1 } }) // true
deepEqual({ a: 1 }, { a: 1, b: 2 })   // false
deepEqual([1, [2, 3]], [1, [2, 3]])   // true
```

(Dates, Maps, Sets, and circular references are out of scope.)
