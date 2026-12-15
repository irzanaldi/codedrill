## Approach
Compare the string's length to `n`: if it is `n` or shorter, return it unchanged; otherwise return its first `n` characters with `"..."` appended.

## Why it works
The check is `str.length <= n`, so a string whose length exactly equals `n` is treated as "not longer than `n`" and returned as-is — matching the rule that only strings strictly longer than `n` get cut. `str.slice(0, n)` then takes precisely the first `n` characters before the ellipsis is added.

## Complexity
Time O(n), Space O(n) for the sliced result (O(1) extra work when the string is returned unchanged).
