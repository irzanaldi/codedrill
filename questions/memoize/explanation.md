## Approach
Cache results in a `Map` keyed by the JSON-serialized argument list; return the stored value on a hit, otherwise compute once and store it.

## Why it works
`JSON.stringify(args)` turns an argument list into a stable string key, so equal arguments always produce the same key (one cache entry) and different arguments produce different keys. The `cache` lives in the closure, persisting across calls. `fn.apply(this, args)` preserves the receiver when computing a miss. This is why `slow(2)` runs `fn` only the first time.

## Steps
1. Build `key = JSON.stringify(args)`.
2. If `cache.has(key)`, return `cache.get(key)`.
3. Else compute `fn.apply(this, args)`, store it, and return it.

## Complexity
Time O(k) per call to serialize k-sized args (lookup itself is O(1)). Space O(d) for d distinct argument sets.
