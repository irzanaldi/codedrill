## Approach
Scan left to right keeping a running prefix `sum` and a map counting how often each prefix sum has occurred. At each element, add the number of earlier prefixes equal to `sum - k`.

## Why it works
A subarray ending at the current index sums to `k` exactly when some earlier prefix equals `sum - k`, because `sum - (sum - k) = k`. The stored count tells us how many such starting points exist, which correctly handles negatives and multiple matches. Seeding `counts.set(0, 1)` lets subarrays that start at index `0` be counted.

## Steps
1. Seed `counts = {0: 1}`, `sum = 0`, `total = 0`.
2. For each `n`: `sum += n`; add `counts.get(sum - k)` (if present) to `total`; bump `counts[sum]`.
3. Trace `[1,1,1], k=2`: sums `1,2,3`; at sum `2` we see `0` (+1), at sum `3` we see `1` (+1) ⇒ `2`.

## Complexity
Time O(n), Space O(n).
