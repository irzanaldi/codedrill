## Approach
Kadane's algorithm: scan once, keeping `current`, the largest subarray sum that ends at the current element, and `best`, the largest seen anywhere.

## Why it works
A subarray ending at `i` is either `nums[i]` alone or the best subarray ending at `i-1` extended by `nums[i]`. `Math.max(nums[i], current + nums[i])` picks the better one, which automatically abandons a running sum that has gone negative (starting fresh beats dragging a deficit). Tracking the max of these per-position bests in `best` gives the global answer.

## Steps
1. Init `best = current = nums[0]`.
2. For `i` from `1`: `current = Math.max(nums[i], current + nums[i])`.
3. `best = Math.max(best, current)`.

Trace `[-2,1,-3,4,-1,2,1,-5,4]`: `current` → -2, 1, -2, 4, 3, 5, 6, 1, 5; `best` peaks at `6`.

## Complexity
Time O(n), Space O(1).
