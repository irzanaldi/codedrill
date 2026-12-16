## Approach
Add one the way you would by hand: start at the least-significant (last) digit and propagate a carry leftward only as far as needed.

## Why it works
Adding one can only ripple through a run of trailing `9`s. The first digit below `9` absorbs the `+1` with no further carry, so you increment it and return immediately. Each `9` you pass becomes `0` and carries. If the loop finishes, every digit was `9` (e.g. `[9,9]` → `[0,0]`), so the number gained a place — prepend `1`.

## Steps
1. Copy the array (don't mutate the input).
2. From the last index leftward: if the digit is `< 9`, increment it and return.
3. Otherwise set it to `0` and continue.
4. If nothing returned, prepend `1` to the all-zeros array.

## Complexity
Time O(n). Space O(n) for the copy/output.
