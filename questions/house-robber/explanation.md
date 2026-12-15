## Approach
Walk the street once, keeping the best total robbed so far; at each house choose the larger of skipping it or robbing it plus the best from two houses back.

## Why it works
The no-adjacent rule makes the decision at house `i` binary: skip it, keeping the best through `i-1` (`curr`), or rob it, which forbids `i-1` and adds `nums[i]` to the best through `i-2` (`prev`). So `next = max(curr, prev + nums[i])`. Rolling `prev` and `curr` forward one house keeps exactly the two totals each step needs, so the invariant "`curr` is the optimum through the latest house" holds throughout.

## Steps
1. Start `prev = 0`, `curr = 0`.
2. For each `n`: `next = max(curr, prev + n)`, then `prev = curr`, `curr = next`.
3. Return `curr`.

Trace `[2,7,9,3,1]`: `curr` goes `2 -> 7 -> 11 -> 11 -> 12`; answer `12` (houses 0 + 2 + 4).

## Complexity
Time O(n) — single pass. Space O(1) — two rolling values.
