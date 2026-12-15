## Approach
The array is sorted, so compare the middle element to the target and discard the half that cannot contain it. Repeat on what remains.

## Why it works
Because the array is ascending, everything left of `mid` is smaller and everything right is larger. If `arr[mid] < target`, the target (if present) must be to the right, so the whole left half plus `mid` can be skipped.

## Steps
1. Keep a window `[lo, hi]`, initially the whole array.
2. `mid = Math.floor((lo + hi) / 2)`. If `arr[mid] === target`, return `mid`.
3. If `arr[mid] < target`, set `lo = mid + 1`; otherwise `hi = mid - 1`.
4. When `lo > hi` the window is empty — return `-1`.

## Complexity
Time O(log n) — the window halves each step. Space O(1).
