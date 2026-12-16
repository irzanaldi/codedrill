## Approach
School-book addition in base 2: walk both strings from the right, add the two bits plus a carry, emit `sum % 2`, and carry `sum / 2` into the next column.

## Why it works
Column addition is correct in any base; base 2 just means each column's value is `0`, `1`, `2`, or `3`. The output bit is `sum % 2` and the carry is `Math.floor(sum / 2)`. Treating a missing digit (one string shorter) as `0` handles unequal lengths. Continuing while `carry > 0` after both strings are exhausted appends the final carried bit (e.g. `'11' + '1'` → leading `'1'`). Building the result by prepending keeps bits in the right order. Working bit-by-bit on strings avoids numeric overflow on very long inputs.

## Steps
1. Index `i`, `j` at the last chars; `carry = 0`.
2. While either index is valid or `carry > 0`: `sum = bitA + bitB + carry`; prepend `sum % 2`; set `carry = floor(sum / 2)`; step both indices left.
3. Return the accumulated string.

## Complexity
Time O(max(m, n)). Space O(max(m, n)) for the result.
