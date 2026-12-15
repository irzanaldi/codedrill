## Approach
Depth-first recursion that carries a dotted `prefix` down the tree: a plain-object value triggers a recursive descent with an extended prefix, while anything else is written as a leaf at its full path.

## Why it works
`prefix` accumulates the path from the root to the current key, so when recursion bottoms out at a non-object the key already holds its complete dotted name. `Object.assign(out, flattenObject(value, path))` folds each child's flattened map into the parent. Arrays and `null` fail the `typeof value === 'object' && !Array.isArray(value)` test, so they are stored as-is rather than descended into.

## Steps
1. For `{ a: { b: 1 }, c: 2 }`, key `a` is a plain object → recurse with prefix `a`.
2. Inside, key `b` is a leaf → set `out['a.b'] = 1`; that map is assigned back.
3. Key `c` is a leaf → set `out['c'] = 2`.
4. Result: `{ 'a.b': 1, 'c': 2 }`.

## Complexity
Time O(n) over all keys in the tree. Space O(n) for the output plus O(d) recursion depth.
