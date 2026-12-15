## Approach
Build the answer in two sweeps without division: a left-to-right pass that stores the product of everything *before* each index, then a right-to-left pass that multiplies in the product of everything *after* it.

## Why it works
`out[i]` is (product of all elements left of `i`) × (product of all elements right of `i`). The first pass writes the running `prefix` into `out[i]` *before* folding `nums[i]` into it, so each slot holds its left product. The second pass does the mirror image with a running `suffix`, so every slot ends up multiplied by both sides — never by itself.

## Steps
1. Fill `out` with `1`. Walk forward: set `out[i] = prefix`, then `prefix *= nums[i]`.
2. Walk backward: `out[i] *= suffix`, then `suffix *= nums[i]`.
3. Trace `[1,2,3,4]`: prefixes give `[1,1,2,6]`, then suffixes fold in to `[24,12,8,6]`.

## Complexity
Time O(n), Space O(1) extra (ignoring the output array).
