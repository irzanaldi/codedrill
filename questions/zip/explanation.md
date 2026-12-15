## Approach
Iterate up to the length of the shorter array, pushing an `[a[i], b[i]]` pair at each index.

## Why it works
Looping only to `Math.min(a.length, b.length)` keeps both indices in bounds, which naturally drops the surplus elements of the longer array. Each iteration emits exactly one index-aligned pair, so the result length matches the shorter input.

## Complexity
Time O(min(n, m)), Space O(min(n, m)).
