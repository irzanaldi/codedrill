Given an `m x n` grid of non-negative numbers, find a path from the top-left to the bottom-right that minimizes the sum of numbers along it. You may only move **right** or **down**. Return that minimum sum.

```js
minPathSum([
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
]) // 7  (1 -> 3 -> 1 -> 1 -> 1)

minPathSum([[1, 2, 3], [4, 5, 6]]) // 12 (1 -> 2 -> 3 -> 6)
```

> DP. The cheapest way to reach a cell is its own value plus the cheaper of (cell above, cell to the left). The first row can only be reached from the left, the first column only from above. Fill the grid in place (or a copy) and read the bottom-right.
