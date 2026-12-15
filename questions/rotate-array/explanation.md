## Approach
Normalize `k` into the range `[0, n)`, then cut the array at `n - shift` and swap the two pieces so the tail comes first.

## Why it works
Rotating right by `shift` moves the last `shift` elements to the front. The expression `((k % n) + n) % n` collapses an oversized `k` (via `% n`) and turns a negative `k` (rotate left) into the equivalent right rotation, always landing in `[0, n)`.

## Steps
1. If the array is empty, return `[]`.
2. `shift = ((k % n) + n) % n`.
3. Return `arr.slice(n - shift)` (the tail) followed by `arr.slice(0, n - shift)` (the head).
4. Trace `[1,2,3,4,5], k=2`: `shift = 2`, tail `[4,5]` + head `[1,2,3]` → `[4,5,1,2,3]`.

## Complexity
Time O(n), Space O(n).
