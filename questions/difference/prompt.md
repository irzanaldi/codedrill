Implement `difference(a, b)` that returns the values in `a` that are **not** present in `b`, preserving order.

```js
difference([1, 2, 3], [2])    // [1, 3]
difference([1, 2, 3], [])     // [1, 2, 3]
difference([1, 2], [1, 2])    // []
```

> A `Set` built from `b` gives O(1) lookups — O(n + m) overall.
