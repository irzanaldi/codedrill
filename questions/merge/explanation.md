## Approach
Shallow-clone `a`, then walk `b`'s keys: when both sides hold a plain object at a key, merge them recursively; otherwise let `b`'s value overwrite.

## Why it works
`{ ...a }` gives a fresh top level so `a` is never mutated, and each recursive call builds its own new object, so nested objects aren't mutated either. The `isPlain` guard (truthy, `typeof === 'object'`, not an array) ensures only genuine objects are merged — arrays and primitives from `b` simply replace `a`'s value, as required.

## Steps
1. `merge({ a: { x: 1 } }, { a: { y: 2 } })` clones to `out = { a: { x: 1 } }`.
2. Key `a`: both sides are plain objects → recurse on `{ x: 1 }` and `{ y: 2 }`.
3. That call returns `{ x: 1, y: 2 }`, assigned to `out.a`.
4. Result: `{ a: { x: 1, y: 2 } }`.

## Complexity
Time O(n) over all keys across both trees. Space O(n) plus recursion depth.
