## Approach
Store entries in a `Map` and treat its insertion order as recency order: re-inserting a key moves it to the newest end, and the first key is always the least-recently-used eviction target.

## Why it works
A `Map` iterates in insertion order. On `get`, deleting then re-setting the key reinserts it at the newest position (and a miss returns `-1`). On `put`, the same delete-then-set refreshes an existing key; if the size then exceeds `capacity`, `cache.keys().next().value` gives the oldest (front) key to evict. So the front is always the LRU entry.

## Steps
1. `get`: miss → `-1`; hit → delete, re-set, return the value.
2. `put`: if the key is present, delete it; then set it.
3. If `size > capacity`, delete the first key.

Trace (capacity 2): put `a`, put `b` → `[a,b]`; `get a` → `[b,a]`; put `c` → evicts `b`; `get b` → `-1`.

## Complexity
`get`/`put` O(1) average. Space O(capacity).
