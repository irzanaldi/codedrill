## Approach
Return `arr.slice(0, n)` — a copy of the first `n` elements.

## Why it works
`slice` copies elements from index `0` up to but not including `n` into a new array, leaving the input untouched. When `n` exceeds the length it simply stops at the end (copying everything), and when `n` is `0` it yields `[]` — so both edge cases are handled for free.

## Complexity
Time O(min(n, len)), Space O(min(n, len)).
