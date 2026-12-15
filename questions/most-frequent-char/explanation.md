## Approach
Tally every character's frequency in a plain object, then walk the original string again and keep the character whose count is the highest seen so far.

## Why it works
The second pass visits characters in their original left-to-right order and updates `best` only on a strict `counts[ch] > bestCount`. A later character that merely *ties* the current best can never beat it, so the winner stays the one that appeared earliest — exactly the tie-break the problem requires.

## Steps
1. Build `counts` so `counts[ch]` is how many times `ch` occurs.
2. Start with `best = str[0]` and `bestCount = 0`.
3. Iterate the string; when `counts[ch] > bestCount`, set `best = ch` and `bestCount = counts[ch]`.
4. For `'abcabc'`, every letter ends at count `2`; scanning left to right, `'a'` reaches `2` first and strict `>` blocks `'b'`/`'c'` from replacing it → `'a'`.

## Complexity
Time O(n) — two linear passes. Space O(k) for the counts of k distinct characters.
