## Approach
Repeatedly replace `n` with the sum of its digits, stopping once a single digit (`n < 10`) is left.

## Why it works
Summing the digits of a multi-digit number always yields something strictly smaller (the largest 3-digit number, 999, collapses to 27), so the outer loop keeps shrinking `n` and must land on a value in `0..9` — the digital root. The inner loop extracts digits the usual way: `n % 10` is the last digit and `Math.floor(n / 10)` drops it.

## Steps
1. While `n >= 10`, run an inner loop that accumulates `sum += n % 10` while peeling digits via `n = Math.floor(n / 10)`.
2. Set `n = sum` and repeat.
3. Trace `38`: `3 + 8 = 11` (still ≥ 10) → `1 + 1 = 2` → return `2`.

## Complexity
Time O(log n) — the first digit-sum pass dominates; later passes are tiny. Space O(1).
