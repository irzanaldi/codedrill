## Approach
Examine the lowest bit with `n & 1`, add it to a counter, then shift `n` right one position with `n >>> 1`; repeat until `n` is 0.

## Why it works
`n & 1` equals 1 exactly when the least-significant bit is set, so adding it tallies that single bit. The unsigned right shift `n >>> 1` discards the bit just counted and slides the next one into place, so every bit is inspected once and the loop ends when no bits remain.

## Steps
1. While `n > 0`: add `n & 1` to `count`.
2. Set `n = n >>> 1` to advance to the next bit.
3. Return `count`. Trace `11` (`1011`): bits `1, 1, 0, 1` sum to `count = 3`.

## Complexity
Time O(number of bits) — O(32), i.e. O(log n). Space O(1).
