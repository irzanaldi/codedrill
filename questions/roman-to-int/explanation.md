## Approach
Scan the string left to right, adding each symbol's value — but subtracting it instead whenever it is smaller than the symbol immediately to its right (the subtractive cases like `IV`, `IX`, `CM`).

## Why it works
Roman numerals are additive except when a smaller symbol sits before a larger one, which encodes "larger minus smaller." Subtracting the smaller value as the loop passes it, then adding the larger value when the loop reaches it, nets the right amount: for `IV` that is `-1` then `+5 = 4`. The final character has no `next`, so it always falls through to addition.

## Steps
1. Map each letter to its numeric value.
2. For each char compare `cur` with `next`: if `cur < next`, do `total -= cur`; otherwise `total += cur`.
3. Trace `MCMXCIV`: `+1000, -100, +1000, -10, +100, -1, +5 = 1994`.

## Complexity
Time O(n) over the string length, Space O(1).
