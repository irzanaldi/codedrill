Given an array of **distinct** positive integers `candidates` and a `target`, implement `combinationSum(candidates, target)` returning all unique combinations that sum to `target`. Each candidate may be reused any number of times.

Combinations are built in candidate order (non-decreasing index), so the output is deterministic:

```js
combinationSum([2, 3, 6, 7], 7) // [[2, 2, 3], [7]]
combinationSum([2, 3, 5], 8)    // [[2, 2, 2, 2], [2, 3, 3], [3, 5]]
```

> Pass a `start` index so you never go back to an earlier candidate — that's what prevents duplicate combinations.
