## Approach
Loop over indices `0` to `n - 1`, pushing `fn(i)` into a result array.

## Why it works
A simple counting loop calls `fn` with each index in order and accumulates the returns. When `n` is `0` (or negative) the loop condition `i < n` is false immediately, so the body never runs and you get an empty array — matching `times(0, ...)` being `[]`.

## Complexity
Time O(n) — one `fn` call per index. Space O(n) for the output array.
