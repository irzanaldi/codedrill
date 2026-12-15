## Approach
Expand around every possible center. For each index try both an odd-length center (one character) and an even-length center (the gap between two characters), keeping the longest palindrome found.

## Why it works
Every palindrome is symmetric about a center, and there are only `2n − 1` centers (each character plus each gap). Expanding outward while `s[l] === s[r]` grows the palindrome until the first mismatch, which is precisely its boundary. Scanning centers left to right and updating only when the new length is strictly greater keeps the earliest-starting palindrome on ties.

## Steps
1. `expand(l, r)` widens while `s[l] === s[r]`, returning the span `r - l - 1`.
2. For each `i`, take `max(expand(i, i), expand(i, i + 1))`.
3. If that beats the best, recompute `start`/`end` from center `i` and the length.
4. Return `s.slice(start, end + 1)`.

Trace `'babad'`: center `i = 1` yields `'bab'` (length 3); `i = 2` also reaches length 3 (`'aba'`) but isn't strictly longer, so the earlier `'bab'` is kept.

## Complexity
Time O(n²) — each of ~`2n` centers expands up to O(n). Space O(1).
