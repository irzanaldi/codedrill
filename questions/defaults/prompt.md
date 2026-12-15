Implement `defaults(obj, defs)` that returns a new object filling in keys from `defs` only where `obj` doesn't already have them. Existing keys in `obj` win.

```js
defaults({ a: 1 }, { a: 9, b: 2 }) // { a: 1, b: 2 }
defaults({}, { x: 1 })             // { x: 1 }
defaults({ a: 1 }, {})             // { a: 1 }
```

> Don't mutate either input — build a fresh object.
