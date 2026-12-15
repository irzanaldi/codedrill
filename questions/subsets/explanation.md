## Approach
Build the power set incrementally: begin with the empty subset, and for each number, add it to a copy of every subset built so far, doubling the collection.

## Why it works
The power set of the first `k` numbers is exactly the subsets of the first `k-1` numbers (those excluding the new element) together with those same subsets each extended by the new element (those including it) — every subset either contains the new number or not. The line `res.concat(res.map(s => [...s, n]))` is precisely "old subsets ++ old subsets with `n` appended." Appending `n` at the end and concatenating in that order reproduces the required ordering.

## Steps
1. Start `res = [[]]`.
2. For each `n`, map every subset in `res` to a copy with `n` appended, and concat those onto `res`.
3. Return `res`.

Trace `[1,2,3]`: `[[]]` -> `[[],[1]]` -> `[[],[1],[2],[1,2]]` -> `[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]`.

## Complexity
Time O(n x 2^n) — `2^n` subsets, each copied in O(n). Space O(n x 2^n) — the output itself.
