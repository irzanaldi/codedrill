Implement `omit(obj, keys)` that returns a new object with the given keys removed — the inverse of `pick`.

```js
omit({ a: 1, b: 2, c: 3 }, ['b']) // { a: 1, c: 3 }
omit({ a: 1 }, ['a'])             // {}
```

- Keys not present on `obj` are simply ignored.
- Do not mutate `obj`.
