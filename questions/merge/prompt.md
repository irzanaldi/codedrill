Implement `merge(a, b)` that returns a new object deeply merging `b` into `a`.

- When both `a` and `b` have a plain-object value at the same key, merge them recursively.
- Otherwise `b`'s value wins.
- Do not mutate `a` or `b`. (Arrays are treated as plain values — `b`'s array replaces `a`'s.)

```js
merge({ a: 1 }, { b: 2 })               // { a: 1, b: 2 }
merge({ a: 1 }, { a: 2 })               // { a: 2 }
merge({ a: { x: 1 } }, { a: { y: 2 } }) // { a: { x: 1, y: 2 } }
```
