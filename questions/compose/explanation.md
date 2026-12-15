## Approach
Return a function that threads its input through all the functions from right to left using `reduceRight`.

## Why it works
`reduceRight` visits `fns` starting at the rightmost element, and the accumulator (`acc`) carries each function's output into the next one to its left — exactly the "innermost runs first" semantics of composition. With no functions, `reduceRight` has nothing to apply and returns the initial value `x` unchanged, giving the identity behavior for free.

## Steps
1. Seed the accumulator with the input `x`.
2. For each fn, right to left, compute `acc = fn(acc)`.
3. Return the final `acc`.

Trace `compose(x => x + 1, x => x * 2)(5)`: start `acc = 5` → rightmost `x * 2` → `10` → `x + 1` → `11`.

## Complexity
Time O(n) in the number of functions. Space O(1) beyond the call itself.
