## Approach
Clone `a`, iterate `b`'s keys, and recurse wherever both sides hold a plain object; in every other case `b`'s value wins. This is the classic recursive deep-merge.

## Why it works
Copying with `{ ...a }` at each level — combined with a fresh object returned by every recursive call — keeps both inputs immutable. `isPlain` (`!== null`, `typeof === 'object'`, not an array) decides where to recurse: only two plain objects at the same key are merged, so `null`, arrays, and primitives are treated as scalars and are overwritten by `b`.

## Steps
1. `mergeDeep({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: 3 })` clones `{ a: 1, b: { x: 1 } }`.
2. Key `b`: both plain → recurse, producing `{ x: 1, y: 2 }`.
3. Key `c`: left side isn't a plain object → `b`'s value copied straight across.
4. Result: `{ a: 1, b: { x: 1, y: 2 }, c: 3 }`.

## Complexity
Time O(n) over every key in both trees. Space O(n) output plus O(d) recursion depth.
