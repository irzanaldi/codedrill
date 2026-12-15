## Approach
Make one pass with a hash map from value to index. For each element, check whether its complement `target - nums[i]` has already been seen.

## Why it works
If `nums[i]` plus some earlier value equals `target`, that earlier value is exactly `target - nums[i]`. Storing each value only *after* checking guarantees we pair with a strictly earlier index, so the returned `[i, j]` always has `i < j`. The map turns the brute-force O(n²) inner search into an O(1) lookup.

## Steps
1. For each `i`, compute `need = target - nums[i]`.
2. If `seen` has `need`, return `[seen.get(need), i]`.
3. Otherwise store `seen.set(nums[i], i)` and continue; return `[]` if no pair is found.

## Complexity
Time O(n), Space O(n).
