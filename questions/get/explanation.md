## Approach
Split the dotted `path` into segments and walk `obj` one segment at a time, falling back to `defaultValue` the moment a step can't be followed.

## Why it works
Before each property access the loop checks `current == null` — loose `==` catches both `null` and `undefined` — so descending through a missing intermediate key never throws; it returns the default instead. After the walk, a final `=== undefined` check covers the case where the path resolved but the leaf value itself is `undefined`.

## Steps
1. `get({ a: 1 }, 'a.b.c', 'default')` splits to `['a','b','c']`.
2. After `a`, `current = 1`; after `b`, `current = (1).b = undefined`.
3. At `c`, `current == null` is true → return `'default'`.

## Complexity
Time O(k) for k path segments. Space O(k) for the split array.
