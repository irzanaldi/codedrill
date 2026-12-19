## Approach
Grid DP. Overwrite each cell with the minimum cost to reach it from the top-left, building up row by row.

## Why it works
Because movement is only right or down, the single step **into** any cell `(r, c)` comes either from directly above `(r-1, c)` or directly to the left `(r, c-1)` — there's no other way in. So the cheapest total to arrive at `(r, c)` is `grid[r][c]` plus the smaller of the cheapest totals to those two predecessors. Those predecessors are always computed before `(r, c)` when you sweep top-to-bottom, left-to-right, so the values you read are final. Edge cells have only one predecessor: the first row can only come from the left, the first column only from above — modeled by treating the missing direction as `Infinity` so `min` ignores it. The start cell keeps its own value. The answer accumulates at the bottom-right. Copying the grid keeps the input unmutated; you could also edit in place.

## Steps
1. Copy the grid into `dp`.
2. Sweep every cell in row-major order, skipping `(0, 0)`.
3. Set `dp[r][c] += min(dp[r-1][c] or ∞, dp[r][c-1] or ∞)`.
4. Return `dp[rows-1][cols-1]`.

## Complexity
Time O(m·n). Space O(m·n) for the copy (reducible to O(n) with a rolling row, or O(1) in place).
