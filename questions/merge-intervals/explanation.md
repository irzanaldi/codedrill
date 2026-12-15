## Approach
Sort the intervals by start, then sweep left to right, extending the current block while the next interval overlaps (or touches) and opening a new block otherwise.

## Why it works
Once sorted by start, any interval overlapping the current block must meet it at the front, so the single test `curr[0] <= last[1]` detects overlap and touching alike. Merging just stretches `last[1]` to `Math.max(last[1], curr[1])`. When `curr` doesn't overlap, no later interval can reach back either (their starts are even larger), so the block is finalized. Copying with `.slice()` avoids mutating the caller's arrays.

## Steps
1. Return `[]` for empty input; copy and sort by `a[0] - b[0]`.
2. Seed the result with a copy of the first interval.
3. For each `curr`: if `curr[0] <= last[1]`, extend `last[1]`; else push a copy of `curr`.

Trace `[[1,3],[2,6],[8,10],[15,18]]`: `[1,3]`, then `[2,6]` (2 ≤ 3 → `[1,6]`), `[8,10]` (8 > 6 → new), `[15,18]` new → `[[1,6],[8,10],[15,18]]`.

## Complexity
Time O(n log n) — dominated by the sort. Space O(n).
