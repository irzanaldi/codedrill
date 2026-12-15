## Approach
Return a function that threads its input through all the functions from left to right using `reduce`.

## Why it works
`reduce` visits `fns` from the first element, and the accumulator carries each function's output into the next one — so the leftmost function runs first, the opposite order of `compose`. With no functions, `reduce` returns the initial value `x` unchanged, giving identity behavior.

## Steps
1. Seed the accumulator with the input `x`.
2. For each fn, left to right, compute `acc = fn(acc)`.
3. Return the final `acc`.

Trace `pipe(x => x + 1, x => x * 2)(5)`: `acc = 5` → `+1` → `6` → `*2` → `12`.

## Complexity
Time O(n) in the number of functions. Space O(1) beyond the call itself.
