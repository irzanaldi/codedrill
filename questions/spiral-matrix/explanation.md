## Approach
Simulate the spiral with four shrinking boundaries — `top`, `bottom`, `left`, `right` — peeling one side of the rectangle per step.

## Why it works
A clockwise spiral is just the outer ring, then the next ring in, and so on. Each ring is four sides: top row left→right, right column top→bottom, bottom row right→left, left column bottom→top. After traversing a side, that row or column is fully consumed, so the corresponding boundary moves inward. The two `if` guards matter for non-square or thin matrices: after `top++` and `right--`, a single remaining row or column could be traversed a second time by the bottom-row or left-column passes. Checking `top <= bottom` before the bottom row and `left <= right` before the left column prevents those duplicate reads. The loop continues while the boundaries still enclose a valid area.

## Steps
1. Set `top = 0`, `bottom = rows - 1`, `left = 0`, `right = cols - 1`.
2. While `top <= bottom && left <= right`:
   - push top row (`left..right`), then `top++`.
   - push right column (`top..bottom`), then `right--`.
   - if `top <= bottom`: push bottom row (`right..left`), then `bottom--`.
   - if `left <= right`: push left column (`bottom..top`), then `left++`.
3. Return the collected list.

## Complexity
Time O(m·n) — each cell visited once. Space O(1) beyond the output.
