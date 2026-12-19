Given an `m x n` matrix, return all its elements in spiral order (clockwise, starting from the top-left).

```js
spiralOrder([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]) // [1, 2, 3, 6, 9, 8, 7, 4, 5]

spiralOrder([[1, 2], [3, 4]]) // [1, 2, 4, 3]
```

> Track four boundaries: `top`, `bottom`, `left`, `right`. Walk the top row left→right, the right column top→bottom, the bottom row right→left, the left column bottom→top — shrinking the matching boundary after each side. Guard the bottom row and left column with `top <= bottom` / `left <= right` so a thin leftover strip isn't traversed twice.
