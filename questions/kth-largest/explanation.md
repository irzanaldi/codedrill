## Approach
Sort a copy of the array in descending order; the `k`-th largest value then sits at index `k - 1`.

## Why it works
Once values are ordered largest-first, rank and position line up directly: index `0` is the largest, index `1` the second largest, so index `k - 1` is the `k`-th. Duplicates occupy their own slots, which is exactly what "k-th largest by value counting duplicates" means. Copying with `[...nums]` avoids mutating the caller's array.

## Steps
1. Copy `nums` and sort it with comparator `(a, b) => b - a` (descending).
2. Return element at index `k - 1`.

## Complexity
Time O(n log n) for the sort. Space O(n) for the copy. (A max-heap popped `k` times is O(n + k log n); quickselect averages O(n).)
