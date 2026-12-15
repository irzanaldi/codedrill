## Approach
Return a recursive `curried` collector: if enough arguments have arrived to match `fn.length` (its arity), call `fn`; otherwise return a function that waits for more and concatenates them.

## Why it works
`fn.length` is the number of declared parameters, so it tells us the target arity. Each partial call keeps its collected `args` in a closure and, when short, returns `(...rest) => curried(...args.concat(rest))` — accumulating across any mix of one-at-a-time or grouped calls. Using `.apply(this, ...)` threads the receiver through. Once `args.length >= fn.length`, it invokes `fn`.

## Steps
1. Gather `...args`.
2. If `args.length >= fn.length`, return `fn.apply(this, args)`.
3. Else return a function that calls `curried` with `args` plus the new `rest`.

Trace `curry(sum)(1)(2)(3)`: `[1]` < 3 → wait; `[1,2]` < 3 → wait; `[1,2,3]` ≥ 3 → `sum(1,2,3) = 6`.

## Complexity
Time O(n) in total arguments. Space O(n) for the accumulated args and call chain.
