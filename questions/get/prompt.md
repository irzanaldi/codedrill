Implement `get(obj, path, defaultValue)` — the lodash-style safe getter.

`path` is a dot-separated string. Walk the object following the path. If any step is missing (or the final value is `undefined`), return `defaultValue`.

```js
get({ a: { b: { c: 42 } } }, 'a.b.c')        // 42
get({ a: 1 }, 'a.b.c', 'default')            // 'default'
get({ x: 1 }, 'x')                           // 1
```

It must never throw on a missing intermediate key.
