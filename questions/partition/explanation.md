## Approach
Walk the array once and route each element into one of two buckets — `pass` when `predicate(x)` is truthy, otherwise `fail` — then return `[pass, fail]`.

## Why it works
Each element is tested exactly once and pushed to exactly one bucket, so nothing is lost or duplicated. Because we iterate in order and only ever `push`, both buckets preserve the input order.

## Steps
1. Start with empty arrays `pass` and `fail`.
2. For each `x`, push to `pass` when `predicate(x)` is truthy, else to `fail`.
3. Return `[pass, fail]`.

## Complexity
Time O(n), Space O(n).
