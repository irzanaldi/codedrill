## Approach
Separate the sign from the magnitude, reverse the digit characters of the absolute value as a string, convert back to a number, then reattach the sign.

## Why it works
Reversing `Math.abs(n)` keeps the minus sign out of the string, so it can never end up in the middle of the result. Parsing the reversed text with `Number(...)` naturally discards leading zeros — `120` becomes `"021"` becomes `21`. Multiplying by `Math.sign(n)` restores the original sign, and because `Math.sign(0)` is `0`, an input of `0` correctly returns `0`.

## Steps
1. Record `sign = Math.sign(n)` and take `Math.abs(n)`.
2. Convert to a string, `split('')`, `reverse()`, `join('')`, then `Number(...)` it back.
3. Return `sign * reversed`.

## Complexity
Time O(d) and Space O(d), where `d` is the digit count (O(log n)).
