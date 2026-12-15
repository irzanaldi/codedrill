## Approach
Concatenate both arrays, build a `Set` from the result, then spread it back into an array.

## Why it works
A JavaScript `Set` discards duplicate values while preserving first-insertion order. Because the spread lists `a` before `b`, the first occurrence of every value — whichever array it came from — fixes its position, giving the unique values in first-seen order.

## Complexity
Time O(n + m), Space O(n + m).
