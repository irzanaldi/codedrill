Implement `pick(obj, keys)` that returns a new object containing only the given keys that actually exist on `obj`.

```js
pick({ a: 1, b: 2, c: 3 }, ['a', 'c']) // { a: 1, c: 3 }
pick({ a: 1 }, ['x'])                  // {}
```

- Keys not present on `obj` are ignored.
- Do not mutate `obj`.
