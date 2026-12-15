## Approach
Recursively rebuild the value: return primitives as-is, map arrays through `deepClone`, and copy each own key of a plain object into a fresh object.

## Why it works
The base case `value === null || typeof value !== 'object'` returns primitives directly — they are immutable, so sharing them is safe. For containers, a brand-new array/object is created at every level and each element is itself cloned, so no reference is shared between source and copy. That is why mutating the clone (e.g. `copy.b.c.push(4)`) can never reach back into the original.

## Steps
1. If `value` is a primitive (or `null`), return it.
2. If it is an array, return `value.map(deepClone)`.
3. Otherwise build `{}` and recurse over `Object.keys(value)`.

## Complexity
Time O(n) across all nodes. Space O(n) for the copy, plus recursion depth.
