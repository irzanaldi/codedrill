## Approach
Bottom-up DP over every amount from `0` to `amount`: `dp[a]` is the fewest coins summing to `a`, found by trying each coin as the last one added.

## Why it works
Any optimal way to make `a` ends with some coin `c`; removing it leaves an optimal way to make `a - c`. So `dp[a] = min over coins of dp[a - c] + 1`. Filling amounts in increasing order guarantees `dp[a - c]` is already final when we use it. `dp[0] = 0` (no coins make zero) seeds the table, and the `Infinity` sentinel propagates through unreachable amounts, which we finally convert to `-1`. Greedy can fail, but checking every coin at every amount cannot.

## Steps
1. Fill `dp` with `Infinity`; set `dp[0] = 0`.
2. For each amount `a` from `1` to `amount`, for each `coin <= a`, set `dp[a] = min(dp[a], dp[a - coin] + 1)`.
3. Return `dp[amount]`, or `-1` if it stayed `Infinity`.

Trace `coins [1,2,5], amount 11`: `dp[5] = 1`, `dp[10] = 2`, and `dp[11] = dp[10] + 1 = 3`.

## Complexity
Time O(amount x coins). Space O(amount).
