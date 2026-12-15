## Approach
Peel off the last digit with `n % 10`, add it to a running total, then drop that digit with `Math.floor(n / 10)`, repeating until `n` reaches 0.

## Why it works
`n % 10` always yields the least-significant digit, and integer-dividing by 10 removes it, so the loop visits each digit exactly once and finishes when `n` becomes 0. An input of `0` skips the loop and returns the initial `sum = 0`.

## Steps
1. While `n > 0`: add `n % 10` to `sum`.
2. Update `n = Math.floor(n / 10)` and repeat; return `sum` once `n` is 0.

## Complexity
Time O(d) = O(log n) in the number of digits, Space O(1).
