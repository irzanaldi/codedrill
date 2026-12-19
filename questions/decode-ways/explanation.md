## Approach
Linear DP where `dp[i]` is the number of ways to decode the prefix ending at index `i`, kept as two rolling variables instead of a full array.

## Why it works
At each position you decide how the current digit was encoded. If `s[i]` is `1-9`, it can stand alone as one letter, inheriting all the ways that decoded the prefix up to `i-1` (`prev1`). Independently, if the two digits `s[i-1]s[i]` form a number in `10..26`, they can be one letter together, inheriting the ways up to `i-2` (`prev2`). The two cases are mutually exclusive ways to end, so you add them. `'0'` is the tricky digit: it has no single-letter form, so it contributes only through the pair branch (`10` or `20`); a `'0'` that can't pair — like in `'06'` or a `'30'` — yields 0 ways, which correctly zeroes out the count. Seeding `prev2 = prev1 = 1` treats the empty prefix and the first valid digit as one way each. Only the last two counts ever matter, so O(1) space suffices.

## Steps
1. If `s` is empty or starts with `'0'`, return 0.
2. `prev2 = 1`, `prev1 = 1`.
3. For `i` from 1 to end: `curr = 0`; add `prev1` if `s[i] !== '0'`; add `prev2` if `10 <= Number(s[i-1]+s[i]) <= 26`.
4. Shift: `prev2 = prev1`, `prev1 = curr`.
5. Return `prev1`.

## Complexity
Time O(n). Space O(1).
