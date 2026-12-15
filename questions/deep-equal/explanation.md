## Approach
Compare with `===` first; if that fails and both sides are non-null objects, check they have the same number of keys and that every key's values are recursively deep-equal.

## Why it works
`a === b` settles primitives and reference-identical objects immediately. If it fails and either side is a non-object (or `null`), they cannot be equal, so return `false`. Otherwise both are objects: equal key *counts* plus `ka.every(k => deepEqual(a[k], b[k]))` ensures identical structure and matching values at every level. Arrays work too, since `Object.keys` yields their indices.

## Steps
1. `a === b` → `true`.
2. If either is a non-object or `null` → `false`.
3. If the key counts differ → `false`.
4. Recurse: every key of `a` must deep-equal the same key in `b`.

Trace `{a:1}` vs `{a:1,b:2}`: key counts `1 !== 2` → `false`.

## Complexity
Time O(n) across nodes. Space O(depth) for recursion.
