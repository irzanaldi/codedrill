## Approach
Backtracking: build the string one character at a time, tracking how many `(` and `)` have been used, and only add a bracket that can still lead to a valid arrangement.

## Why it works
Two invariants keep every prefix legal. Adding `(` only while `open < n` never exceeds `n` pairs. Adding `)` only while `close < open` guarantees each `)` closes an existing unmatched `(`, so no prefix ever has more `)` than `(`. When the string reaches length `2 * n`, both counts must equal `n`, so it is a complete, balanced sequence and is recorded. Trying `(` before `)` at each step produces the deterministic sorted order.

## Steps
1. Recurse with `curr`, `open`, `close`, starting at `('', 0, 0)`.
2. If `curr.length === 2 * n`, push `curr` and return.
3. If `open < n`, recurse adding `(`.
4. If `close < open`, recurse adding `)`.

Trace `n = 2`: `(` -> `((` -> `(()` -> `(())`; backtrack -> `()` -> `()(` -> `()()`. Result `['(())', '()()']`.

## Complexity
Time O(4^n / sqrt(n)) — one branch per valid sequence (the nth Catalan number), each O(n) to build. Space O(n) — recursion depth.
