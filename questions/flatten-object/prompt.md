Implement `flattenObject(obj)` that flattens a nested object into a single level, joining keys with dots.

```js
flattenObject({ a: { b: 1 }, c: 2 }) // { 'a.b': 1, 'c': 2 }
flattenObject({ a: { b: { c: 3 } } }) // { 'a.b.c': 3 }
flattenObject({ x: 1 })               // { 'x': 1 }
```

> Recurse into plain objects, building up a dotted prefix as you descend.
