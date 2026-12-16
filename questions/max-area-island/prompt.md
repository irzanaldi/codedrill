Given a grid of `1` (land) and `0` (water), implement `maxAreaOfIsland(grid)` returning the area (number of cells) of the largest island. Cells connect horizontally or vertically. Return `0` if there is no land.

```js
maxAreaOfIsland([
  [1, 1, 0],
  [1, 0, 0],
  [0, 0, 1],
]) // 3
```

> DFS each island and have the recursion return its size: `1 + sum of the four neighbors`.
