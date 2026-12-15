## Approach
Reject anything below 2, then try every candidate divisor `i` from 2 while `i * i <= n`; if none divides `n`, it is prime.

## Why it works
Divisors come in pairs `i` and `n / i`, and the smaller member of each pair is always ≤ √n. So if `n` had any factor at all, one would show up at or below √n — meaning the loop can stop once `i * i` exceeds `n`. Testing `i * i <= n` checks that bound without computing a square root.

## Steps
1. If `n < 2`, return `false`.
2. For `i` from 2 while `i * i <= n`: return `false` at the first `i` with `n % i === 0`.
3. If the loop finishes with no divisor found, return `true`.

## Complexity
Time O(√n), Space O(1).
