## Approach
Count how many of each letter the `magazine` provides, then spend those letters one at a time to cover `note`, failing the moment a required letter is unavailable.

## Why it works
Each magazine letter may be used at most once, which is exactly a budget. `counts[ch]` is that budget, and decrementing it as each note letter is consumed guarantees no letter is reused. The guard `!counts[ch]` rejects both a letter never in the magazine (`undefined`) and one already exhausted (`0`), since both are falsy.

## Steps
1. Build `counts` from `magazine`: `counts[ch] = (counts[ch] || 0) + 1`.
2. For each character of `note`, if `!counts[ch]` return `false`.
3. Otherwise decrement `counts[ch]` and continue.
4. If the whole note is covered, return `true`. E.g. `'aa'` vs `'ab'`: the first `a` drops `counts.a` to `0`, so the second `a` hits `!counts[ch]` → `false`.

## Complexity
Time O(n + m) for a note of length n and magazine of length m. Space O(k) for the distinct-letter counts.
