## Approach
Multiply a running accumulator by every integer from 2 up to `n`.

## Why it works
`n!` is the product `1·2·3···n`. Starting `result` at `1` is the identity for multiplication, so it already holds the correct answer for `0!` and `1!` (where the loop body never runs); multiplying in `2..n` extends it to larger `n`.

## Steps
1. Initialize `result = 1`.
2. For `i` from 2 to `n`, do `result *= i`, then return `result`.

## Complexity
Time O(n), Space O(1).
