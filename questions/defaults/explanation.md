## Approach
Shallow-copy `obj` first, then loop over `defs` and add only the keys the copy doesn't already have, so any value already in `obj` wins.

## Why it works
Spreading `{ ...obj }` makes every key `obj` owns present before `defs` is consulted. The guard `!(key in out)` tests key *presence*, not truthiness, so a default is applied only when the key is genuinely absent — a key explicitly set to `undefined`, `0`, or `false` in `obj` is kept. Neither input is mutated because every write lands on the fresh `out`.

## Complexity
Time O(n + m) — copy `obj`'s n keys, then scan `defs`'s m keys. Space O(n + m) for the new object.
