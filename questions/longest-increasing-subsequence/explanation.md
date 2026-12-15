## Approach
For each index, compute `dp[i]` = the length of the longest strictly increasing subsequence that ends exactly at `i`, by extending the best compatible earlier element.

## Why it works
Any increasing subsequence ending at `i` is either `nums[i]` alone (length 1) or a shorter one ending at some earlier `j` with `nums[j] < nums[i]`, extended by `nums[i]`. So `dp[i] = 1 + max(dp[j])` over all valid `j`, with a floor of 1. Because `j < i`, every `dp[j]` is already final when we reach `i`. The answer is the max `dp[i]`, since the subsequence may end at any position.

## Steps
1. Initialize every `dp[i] = 1` (each element alone is a subsequence of length 1).
2. For each `i`, scan `j < i`; if `nums[j] < nums[i]`, set `dp[i] = max(dp[i], dp[j] + 1)`.
3. Track and return the running `best`.

Trace `[10,9,2,5,3,7,101,18]`: the chain `2,5,7,101` gives `dp` values `1,2,3,4`; `best = 4`.

## Complexity
Time O(n^2) — nested scan. Space O(n) — the `dp` array.
