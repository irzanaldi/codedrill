## Approach
Walk `1..n` and, for each value, pick the first matching rule in an `if / else if` chain ordered most-specific first.

## Why it works
A multiple of 15 is also a multiple of both 3 and 5, so it has to be tested before the 3 and 5 cases. Checking `i % 15 === 0` first prevents `i % 3 === 0` from catching those numbers and wrongly pushing `'Fizz'`. Because the branches are chained with `else`, exactly one of them runs per number.

## Steps
1. For each `i`, test `i % 15 === 0` → push `'FizzBuzz'`.
2. Else `i % 3 === 0` → `'Fizz'`; else `i % 5 === 0` → `'Buzz'`.
3. Else push the number `i` itself.

## Complexity
Time O(n), Space O(n) for the output array.
