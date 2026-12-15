## Approach
The number of ways to reach step `n` equals the ways to reach `n-1` plus the ways to reach `n-2`, because the final move is either a single or a double step. This is Fibonacci, so we carry just the last two counts.

## Why it works
Every path to step `n` finishes with one last hop: from `n-1` (a 1-step) or from `n-2` (a 2-step). Those two path sets are disjoint and cover all cases, so `ways(n) = ways(n-1) + ways(n-2)`. The base counts are `ways(0) = 1` (stand still) and `ways(1) = 1`, which the initial `a = b = 1` encodes. Each iteration advances the pair by one step, so after `n` iterations `a` holds `ways(n)`.

## Steps
1. Start `a = 1`, `b = 1` (counts for the two previous steps).
2. Repeat `n` times: `next = a + b`, then slide `a = b`, `b = next`.
3. Return `a`.

Trace `n = 3`: start `(1,1)` → `(1,2)` → `(2,3)` → `(3,5)`; return `a = 3`.

## Complexity
Time O(n) — one pass. Space O(1) — only two variables.
