## Approach
Recurse into the structure: recursively flatten any element that is itself an array, and collect everything else as-is.

## Why it works
Each nested array is handed back to `flatten`, which returns a fully flat array; spreading that into `out` drops its leaves in order. The recursion bottoms out on non-array values, so nesting of any depth is handled without a manual stack, and building a new `out` leaves the input untouched.

## Steps
1. Create `out = []`.
2. For each `item`: if `Array.isArray(item)`, recurse and spread the result into `out`; otherwise push `item`.
3. Return `out`.

Trace `flatten([1, [2, [3]]])`: push `1` → recurse `[2, [3]]` (push `2` → recurse `[3]` → push `3`) → `[1, 2, 3]`.

## Complexity
Time O(n) over all elements (deeply nested input re-copies through the `...` spread, trending toward O(n·d) for depth `d`). Space O(n) output plus O(d) recursion stack.
