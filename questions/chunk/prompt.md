Implement `chunk(arr, size)` that splits `arr` into groups of at most `size` elements.

```js
chunk([1, 2, 3, 4], 2)    // [[1, 2], [3, 4]]
chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
chunk([1, 2], 5)          // [[1, 2]]
```

- The final group holds the remainder when the length isn't an exact multiple.
- If `size < 1`, return `[]`.
- Do not mutate the input.
