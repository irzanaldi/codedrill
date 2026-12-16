## Approach
Backtracking: build a permutation position by position. At each step pick one of the still-unused numbers, recurse, and move on to the next pick.

## Why it works
Every permutation is a sequence of "which element comes next" choices. By looping over `remaining` in order and recursing with that element removed, you generate each ordering exactly once, and the fixed left-to-right choice order makes the output deterministic. When `remaining` is empty, `current` is a complete permutation.

## Steps
1. Start with `current = []` and `remaining = nums`.
2. If `remaining` is empty, push a copy of `current` and return.
3. For each index `i` in `remaining`, recurse with `current + remaining[i]` and `remaining` minus index `i`.

## Complexity
Time O(n x n!) — there are `n!` permutations, each costing O(n) to build. Space O(n x n!) for the output (O(n) recursion depth aside).
