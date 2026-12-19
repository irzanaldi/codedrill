## Approach
Two pointers at the ends of the input, writing into the result from the back. The bigger of the two end-squares is the next-largest value overall.

## Why it works
The input is sorted, so squares form a valley: they decrease toward the element closest to zero, then increase. That means the **maximum** square is always at one end — either the most-negative number or the most-positive one. Compare the two ends by absolute value; the larger one's square is the largest remaining value, so place it at the current back slot and move that pointer inward. Repeating pours values into the result in strictly non-increasing order as `i` walks backward, which leaves the result sorted ascending. Writing back-to-front avoids any shifting or final sort.

## Steps
1. Allocate `result` of length `n`; `lo = 0`, `hi = n - 1`.
2. For `i` from `n - 1` down to `0`: if `|nums[lo]| > |nums[hi]|`, write `nums[lo]²` and `lo++`; else write `nums[hi]²` and `hi--`.
3. Return `result`.

## Complexity
Time O(n). Space O(n) for the output (O(1) extra beyond it).
