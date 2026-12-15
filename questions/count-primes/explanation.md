## Approach
Use the Sieve of Eratosthenes: assume every number below `n` is prime, then cross out the multiples of each prime you find, and count what remains.

## Why it works
Every composite number has a prime factor no larger than its square root, so once you have sieved with each `i` while `i * i < n`, every composite below `n` has been marked `false`. The inner loop can start at `i * i` because smaller multiples of `i` (like `2i`, `3i`) were already crossed out by smaller primes.

## Steps
1. Return 0 for `n < 2`; otherwise make a boolean `sieve` of length `n`, all `true`, then set indexes `0` and `1` to `false`.
2. For each `i` from 2 while `i * i < n`: if `sieve[i]` is still `true`, mark `sieve[j] = false` for every `j = i*i, i*i + i, …`.
3. Count the entries still `true`.

## Complexity
Time O(n log log n), Space O(n).
