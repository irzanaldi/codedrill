## Approach
A prefix DP: `dp[i]` is `true` when the first `i` characters of `s` split into dictionary words. Each prefix is valid if some earlier valid breakpoint is followed by a dictionary word.

## Why it works
If the first `i` characters segment, the segmentation has a last word occupying `s[j..i]`; the part before it, `s[0..j]`, must itself segment, i.e. `dp[j]` is `true`. Scanning every split point `j < i` tries all possible final words, so `dp[i]` is `true` iff some `j` satisfies both `dp[j]` and `s.slice(j, i)` being in the dictionary. `dp[0] = true` seeds the empty prefix. A `Set` makes each membership test O(1).

## Steps
1. Put words in a `Set`; make `dp` of length `n + 1`, all `false`; set `dp[0] = true`.
2. For each `i` from `1`, scan `j < i`; if `dp[j]` and `s.slice(j, i)` is a word, set `dp[i] = true` and break.
3. Return `dp[n]`.

Trace `'leetcode'`: `dp[4]` becomes true via `'leet'`, then `dp[8]` via `'code'`.

## Complexity
Time O(n^2) substring checks, each slicing/hashing up to O(n) chars, so O(n^3) worst case. Space O(n).
