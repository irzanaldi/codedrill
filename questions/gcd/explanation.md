## Approach
Euclid's algorithm: repeatedly replace the pair `(a, b)` with `(b, a % b)` until `b` becomes 0; the surviving `a` is the GCD.

## Why it works
Writing `a = q·b + (a % b)`, any number that divides both `a` and `b` also divides the remainder `a % b`, and vice versa — so `gcd(a, b) = gcd(b, a % b)`. Each step produces a strictly smaller remainder, guaranteeing `b` reaches 0, and `gcd(a, 0) = a`.

## Steps
1. While `b !== 0`: save `t = b`, set `b = a % b`, then `a = t`.
2. Return `a`.
3. Trace `gcd(12, 8)`: `(12, 8)` → `(8, 4)` → `(4, 0)` → return `4`.

## Complexity
Time O(log(min(a, b))), Space O(1).
