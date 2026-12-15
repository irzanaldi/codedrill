A robot sits top-left of an `m × n` grid and can only move **right** or **down**. Implement `uniquePaths(m, n)` returning how many distinct paths reach the bottom-right corner.

```js
uniquePaths(3, 7) // 28
uniquePaths(3, 2) // 3
uniquePaths(1, 1) // 1
```

> Each cell's path count is the sum of the cell above and the cell to its left. One rolling row is enough.
