## Approach
Bottom-up DP where `dp[i]` is the cheapest cost to stand on stair `i`. Each stair is reached from one or two below, and you only pay a stair's cost when you step off it. Two rolling variables replace the full array.

## Why it works
To reach stair `i` you either came from `i-1` (paying `cost[i-1]`) or from `i-2` (paying `cost[i-2]`), so `dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])`. The "top" is index `cost.length`, reachable for free from the last two stairs. Starting free at index 0 or 1 means `dp[0] = dp[1] = 0`.

## Steps
1. Keep `a = dp[i-2]`, `b = dp[i-1]`, both starting at `0`.
2. For `i` from `2` to `cost.length`: `cur = min(b + cost[i-1], a + cost[i-2])`; shift `a = b`, `b = cur`.
3. Return `b`, the cost to reach the top.

## Complexity
Time O(n). Space O(1) — only two rolling values.
