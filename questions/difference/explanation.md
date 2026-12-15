## Approach
Put `b` into a `Set` for O(1) lookups, then keep the elements of `a` that are not in it.

## Why it works
`filter` walks `a` in its original order, so the result preserves order automatically. Using a `Set` makes each "is this value in `b`?" test O(1) instead of re-scanning `b` every time, which drops the overall cost from O(n·m) to O(n + m).

## Complexity
Time O(n + m), Space O(m) for the set.
