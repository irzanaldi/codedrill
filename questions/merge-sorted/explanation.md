## Approach
Two pointers, one into each array; repeatedly take the smaller head into the output, then append whatever remains once one side empties.

## Why it works
Both inputs are ascending, so the smallest value not yet placed is always at one of the two current heads. Taking the smaller — with `<=` so equal values stay stable — and advancing only that pointer keeps the output sorted. When one array runs out, the other's leftover is already sorted and no smaller than what's placed, so it can be appended wholesale.

## Steps
1. `i = j = 0`, `out = []`.
2. While both arrays still have elements, push the smaller of `a[i]` / `b[j]` and advance that pointer.
3. Drain any remaining elements from `a`, then from `b`.

## Complexity
Time O(n + m), Space O(n + m) for the output.
