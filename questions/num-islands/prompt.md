Given a grid of `'1'` (land) and `'0'` (water) strings, implement `numIslands(grid)` returning the number of islands. An island is land connected horizontally or vertically.

```js
numIslands([
  ['1', '1', '0'],
  ['1', '0', '0'],
  ['0', '0', '1'],
]) // 2
```

> Scan every cell; when you hit unvisited land, flood-fill (DFS) its whole island to `'0'` so you count it once.
