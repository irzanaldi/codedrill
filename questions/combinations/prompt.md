Return all combinations of `k` numbers chosen from the range `1..n`. Each combination is ascending, and the outer list follows the natural backtracking order shown below.

```js
combine(4, 2) // [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]
combine(3, 1) // [[1],[2],[3]]
combine(3, 3) // [[1,2,3]]
```

> Backtrack with a `start` value so each pick only considers numbers greater than the last — this gives ascending combinations and avoids duplicates like `[2,1]`. When the current combination reaches length `k`, record a **copy** of it. Iterate `i` from `start` to `n`, recursing with `start = i + 1`.
