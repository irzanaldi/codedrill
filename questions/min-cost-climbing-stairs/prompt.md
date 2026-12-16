Each `cost[i]` is the price to step off stair `i`. You can climb 1 or 2 stairs at a time and may start at index `0` or `1`. Implement `minCostClimbingStairs(cost)` returning the cheapest cost to reach the top (just past the last stair).

```js
minCostClimbingStairs([10, 15, 20])                          // 15
minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])  // 6
```

> `dp[i]` = cheapest cost to reach stair `i`. Reach it from `i-1` or `i-2`, paying that stair's cost on departure.
