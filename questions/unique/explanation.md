## Approach
Construct a `Set` from the array and spread it back out into a new array.

## Why it works
A `Set` stores each value at most once and iterates in insertion order, so building one from `arr` keeps the first occurrence of every value and drops later repeats. Spreading with `[...]` turns that ordered set back into an array.

## Complexity
Time O(n), Space O(n).
