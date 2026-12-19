## Approach
Backtracking that builds combinations one element at a time, always choosing from numbers larger than the last pick via a `start` cursor.

## Why it works
A combination is a set, so order doesn't matter — `[1,2]` and `[2,1]` are the same. Enforcing ascending order by only ever picking numbers `>= start` collapses each set to a single canonical sequence, which eliminates duplicates for free. The recursion explores a tree: at each level you try every valid next number `i` from `start` to `n`, then recurse with `start = i + 1` so the next pick is strictly larger. When the working list reaches length `k`, it's a complete combination and gets recorded. Pushing a **copy** (`[...current, i]` is already a fresh array each call here) is essential — reusing one mutable array would leave every stored result pointing at the same, later-emptied list. The left-to-right iteration produces exactly the lexicographic order shown.

## Steps
1. `backtrack(start, current)`: if `current.length === k`, push it and return.
2. For `i` from `start` to `n`: recurse with `backtrack(i + 1, [...current, i])`.
3. Kick off with `backtrack(1, [])`; return the collected list.

## Complexity
Time O(k · C(n, k)) — each of the C(n,k) combinations costs O(k) to build. Space O(k) recursion depth plus the output.
