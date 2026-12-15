Implement `minDistance(a, b)` returning the minimum number of single-character edits (insert, delete, or replace) needed to turn `a` into `b`. This is the Levenshtein distance.

```js
minDistance('horse', 'ros')          // 3
minDistance('intention', 'execution') // 5
minDistance('abc', 'abc')            // 0
```

> `dp[i][j]` = distance between the first `i` chars of `a` and first `j` of `b`. Match → copy the diagonal; otherwise 1 + min(insert, delete, replace).
