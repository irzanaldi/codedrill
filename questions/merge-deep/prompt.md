Implement `mergeDeep(a, b)` that recursively merges object `b` into object `a`, returning a new object. When both sides hold a plain object at the same key, merge them recursively; otherwise `b`'s value wins.

```js
mergeDeep({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: 3 })
// { a: 1, b: { x: 1, y: 2 }, c: 3 }

mergeDeep({ a: 1 }, { a: 2 }) // { a: 2 }
```

> Treat arrays and `null` as scalars here — only recurse into plain objects.
