## Approach
Deduplicate `a` with a `Set`, then keep only the values that also appear in `b` (tested against a `Set` built from `b`).

## Why it works
`new Set(a)` drops repeats while iteration order stays first-seen, so each shared value is emitted once, in `a`'s order. Membership lookups in `inB` are O(1), turning what would be a nested scan into linear work. The `[1, 1, 2]` case collapses to `[1, 2]` precisely because of the dedupe on `a`.

## Complexity
Time O(n + m), Space O(n + m) for the two sets.
