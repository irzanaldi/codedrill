## Approach
Build a tally object, incrementing a per-key counter for every item.

## Why it works
`fn(item)` maps each item to a bucket key, and `(out[key] || 0) + 1` treats a not-yet-seen key as `0` — so the first occurrence initializes the count to `1` and later ones add to it. Object keys are coerced to strings, which is why numeric keys like `1` and `2` show up as the output's keys.

## Steps
1. Start with an empty object `out`.
2. For each item compute `key = fn(item)`.
3. Set `out[key] = (out[key] || 0) + 1`.

## Complexity
Time O(n), Space O(k) — `k` distinct keys.
