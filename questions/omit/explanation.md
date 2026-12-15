## Approach
Load the keys to remove into a `Set`, then copy every key of `obj` whose name isn't in that set into a new object.

## Why it works
A `Set` gives O(1) membership checks, so filtering stays linear even for many keys. Iterating `obj`'s own keys means any name in `keys` that `obj` doesn't actually have is never encountered, so absent keys are ignored for free. The original `obj` is never written to.

## Complexity
Time O(n + m) — build the set from m keys, then scan n keys. Space O(n + m).
