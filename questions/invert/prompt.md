Implement `invert(obj)` that swaps keys and values — each value becomes a key pointing at the original key.

```js
invert({ a: 1, b: 2 }) // { 1: 'a', 2: 'b' }
invert({ x: 'y' })     // { y: 'x' }
invert({})             // {}
```

If two keys share a value, the later one wins (object keys are unique).
