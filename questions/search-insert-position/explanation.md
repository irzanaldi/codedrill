## Approach
Standard binary search. If the target is found, return its index; otherwise the search naturally converges on the correct insertion index.

## Why it works
Each step halves the live range `[lo, hi]`. When `nums[mid] < target`, every element at or left of `mid` is too small, so the answer is in `mid + 1 .. hi`. When `nums[mid] > target`, the answer is in `lo .. mid - 1`. The loop exits when `lo > hi`, and at that moment `lo` points at the first element greater than the target — which is exactly where the target belongs to keep the array sorted. If the target equals some element, that element is returned mid-loop. This single invariant covers all four cases: found, insert in the middle, insert at the front (`lo` stays 0), and insert past the end (`lo` reaches `length`).

## Steps
1. `lo = 0`, `hi = nums.length - 1`.
2. While `lo <= hi`: `mid = floor((lo + hi) / 2)`.
3. If `nums[mid] === target`, return `mid`.
4. If `nums[mid] < target`, `lo = mid + 1`; else `hi = mid - 1`.
5. After the loop, return `lo` (the insertion point).

## Complexity
Time O(log n). Space O(1).
