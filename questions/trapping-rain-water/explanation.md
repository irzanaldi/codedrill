## Approach
Two pointers sweep from both ends, each tracking the tallest bar seen so far on its side (`leftMax`, `rightMax`). Always advance the pointer on the shorter side, adding the water that bar can hold.

## Why it works
Water above a bar equals `min(leftMax, rightMax) - height`. When `heights[lo] < heights[hi]`, the right side already has a bar at least as tall as `heights[hi]`, so `rightMax` is guaranteed to exceed `heights[lo]` — meaning `leftMax` alone is the binding wall for `lo`. That makes it safe to settle `lo` using only `leftMax`, and symmetrically for `hi`.

## Steps
1. `lo = 0`, `hi = last`, both maxes and `water` at `0`.
2. If `heights[lo] < heights[hi]`: update `leftMax`, add `leftMax - heights[lo]`, then `lo++`.
3. Else: update `rightMax`, add `rightMax - heights[hi]`, then `hi--`.
4. Stop when `lo` meets `hi`.

## Complexity
Time O(n), Space O(1).
