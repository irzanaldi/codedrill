## Approach
Sort a copy of the array, then fix each element `i` and move two pointers (`lo`, `hi`) inward to find pairs that complete a zero-sum triplet, skipping duplicate values.

## Why it works
With the array sorted, a `sum` that is too small can only grow by moving `lo` right, and one too large can only shrink by moving `hi` left — so a single linear scan finds every valid pair for a fixed `i`. Sorting also makes each triplet ascending and the overall output ordered automatically. Skipping repeated values at `i`, `lo`, and `hi` prevents duplicate triplets.

## Steps
1. Sort a copy. For each `i`, skip it if `sorted[i]` equals the previous value.
2. Set `lo = i + 1`, `hi = last`; compute `sum` of the three.
3. If `sum === 0`, record the triplet and advance both pointers past duplicates; if `sum < 0` do `lo++`; if `sum > 0` do `hi--`.

## Complexity
Time O(n²), Space O(n) for the sorted copy.
