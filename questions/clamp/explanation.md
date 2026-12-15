## Approach
Raise `n` up to at least `min`, then cap the result down to at most `max`, by nesting `Math.max` inside `Math.min`.

## Why it works
`Math.max(n, min)` can never return less than `min`, and wrapping it in `Math.min(..., max)` can never return more than `max`. If `n` already sits inside `[min, max]`, both calls pass it through unchanged, so an in-range value is returned as-is while out-of-range values snap to the nearest bound.

## Complexity
Time O(1), Space O(1).
