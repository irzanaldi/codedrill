## Approach
Wrap `fn` in a closure that forwards every argument (and `this`) and logically negates its boolean result.

## Why it works
`fn.apply(this, args)` runs the original predicate with the same receiver and arguments, and the `!` operator flips its truthiness into a boolean. Returning a function (rather than a value) is what lets it drop straight into higher-order helpers like `Array.prototype.filter`.

## Complexity
Time O(1) overhead per call. Space O(1).
