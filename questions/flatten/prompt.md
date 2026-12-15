Implement `flatten(arr)` that returns a new, fully flattened array — nested arrays of **any depth** become a single flat array.

```js
flatten([1, [2, 3], 4])        // [1, 2, 3, 4]
flatten([1, [2, [3, [4]]]])    // [1, 2, 3, 4]
```

- Order is preserved.
- Do not mutate the input.
- Don't use the built-in `Array.prototype.flat(Infinity)` — implement it yourself.
