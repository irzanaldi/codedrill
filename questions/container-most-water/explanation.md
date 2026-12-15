## Approach
Two pointers at the far ends; measure the area they bound, then move the pointer sitting on the shorter line inward.

## Why it works
The area is `Math.min(heights[lo], heights[hi]) * (hi - lo)` — capped by the shorter line. Starting at maximum width, moving the taller line inward only loses width while the shorter line still limits the height, so it can never improve. Only discarding the shorter line gives a chance at a taller bound, so every pair we skip is provably no better than what we've already measured.

## Steps
1. `lo = 0`, `hi = last index`, `best = 0`.
2. Compute the area for the current pair and update `best`.
3. If `heights[lo] < heights[hi]`, do `lo++`; otherwise `hi--`.
4. Stop when `lo` meets `hi`.

## Complexity
Time O(n) — one pass, the pointers move toward each other. Space O(1).
