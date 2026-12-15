## Approach
Fast (binary) exponentiation: repeatedly square the base and multiply it into the result only at the exponent bits that are 1; handle a negative exponent by taking the reciprocal.

## Why it works
In binary, `x^n` is the product of `x^(2^k)` over the set bits `k` of `n`. Squaring `base` each iteration generates exactly the sequence `x^1, x^2, x^4, …`, and `exp % 2 === 1` detects whether the current lowest bit is set and thus whether to fold `base` into `result`. For negative `n`, `x^n = 1 / x^(-n)`.

## Steps
1. If `n < 0`, return `1 / myPow(x, -n)`.
2. While `exp > 0`: if `exp` is odd, `result *= base`; then square `base` and halve `exp` with `Math.floor(exp / 2)`.
3. Trace `myPow(2, 10)`: `base` grows `2 → 4 → 16 → 256`; `result` picks up `4` (at `exp` 5) then `256` (at `exp` 1) = `1024`.

## Complexity
Time O(log n) — `exp` halves each step. Space O(1) (a negative exponent adds just one recursive call).
