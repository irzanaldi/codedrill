## Approach
Keep only the two most recent Fibonacci numbers in `a` and `b` and roll them forward `n` times, instead of recursing.

## Why it works
Each term depends solely on the previous two, so the whole sequence never needs to be stored. The loop maintains the invariant that `a` holds `fib(i)` after `i` iterations: computing `next = a + b` and then shifting `a = b`, `b = next` advances both values by one position.

## Steps
1. Start with `a = 0` (`fib(0)`) and `b = 1` (`fib(1)`).
2. Each pass: `next = a + b`, then slide `a = b` and `b = next`.
3. Run the loop `n` times and return `a`. For `n = 0` the loop is skipped and the initial `a = 0` is returned.

## Complexity
Time O(n), Space O(1).
