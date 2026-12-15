## Approach
Wrap `fn` in a function that declares a single parameter and forwards only that one argument, discarding any extras.

## Why it works
Because the wrapper calls `fn(arg)` with just the first argument, any additional arguments the caller supplies never reach `fn`. That is the classic `['1','2','3'].map(parseInt)` fix: `map` passes `(value, index, array)`, and `parseInt` would otherwise read `index` as a radix — `unary` drops it, so only the value is parsed.

## Complexity
Time O(1) overhead per call. Space O(1).
