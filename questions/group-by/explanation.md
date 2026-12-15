## Approach
Build an object of buckets; append each item to the array stored under its computed key, creating that array the first time the key appears.

## Why it works
`fn(item)` picks the bucket. Initializing `out[key] = []` only when it's missing guarantees the array exists before the `push`. Because we scan `arr` in order and always append, items keep their original order within each group.

## Steps
1. Start with an empty object `out`.
2. For each item: compute `key = fn(item)`; if `out[key]` is absent, set it to `[]`.
3. `push` the item into `out[key]`.

## Complexity
Time O(n), Space O(n) — every item is stored once.
