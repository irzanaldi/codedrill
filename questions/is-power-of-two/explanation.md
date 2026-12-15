## Approach
A positive integer is a power of two exactly when it has a single set bit, which the expression `n > 0 && (n & (n - 1)) === 0` tests directly.

## Why it works
A power of two in binary is one `1` followed by zeros, e.g. `1000`. Subtracting 1 turns it into `0111` — the lone bit flips off and every lower bit flips on — so `n & (n - 1)` shares no bits with `n` and equals 0. Any number with two or more set bits keeps at least one bit after the AND, giving a nonzero result. The `n > 0` guard rejects 0 and negatives, for which the bit trick would otherwise misfire.

## Complexity
Time O(1), Space O(1).
