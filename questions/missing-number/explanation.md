## Approach
Compare the expected sum of `0..n` against the actual array sum; the gap is the missing number.

## Why it works
The complete set `0..n` sums to `n(n + 1) / 2`. The array contains every one of those numbers except the missing one, so `expected - actual` cancels all present values and leaves exactly the absent one. Note `n = nums.length`, since the array holds `n` of the `n + 1` numbers.

## Steps
1. `n = nums.length`; `expected = n * (n + 1) / 2`.
2. `actual = nums.reduce(...)` — the real sum.
3. Return `expected - actual`.

Trace `[3, 0, 1]`: `n = 3`, `expected = 6`, `actual = 4` → `2`.

## Complexity
Time O(n), Space O(1).
