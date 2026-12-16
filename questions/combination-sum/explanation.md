## Approach
Backtracking over a shrinking `remaining` target. At each step try candidates from a `start` index onward, subtracting the chosen value; reuse is allowed by recursing with the **same** index.

## Why it works
Passing `start` (and recursing with `i`, not `i + 1`) means a combination is always built in non-decreasing index order. That canonical order makes `[2,2,3]` reachable only one way, so no duplicates appear even though candidates repeat. `remaining === 0` is a complete combination; `remaining < 0` means we overshot and prune.

## Steps
1. `backtrack(start, remaining, current)`.
2. If `remaining === 0`, record `current`. If `remaining < 0`, stop.
3. For `i` from `start` to end, recurse with `backtrack(i, remaining - candidates[i], current + candidates[i])` — reusing index `i` allows repeats.

## Complexity
Time is exponential in the worst case (roughly O(n^(target/min)) branches). Space O(target/min) for recursion depth plus the output.
