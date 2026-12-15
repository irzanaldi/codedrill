## Approach
Two passes: first tally how many times each character occurs, then scan left to right for the first character whose tally is exactly `1`.

## Why it works
A character is unique when its total count is `1`, but you can't know that count until the whole string has been seen — hence the separate counting pass. The second pass walks in index order, so the first count-`1` character it reaches is by definition the earliest unique one. If none qualifies, return `-1`.

## Steps
1. Build `counts` so `counts[ch]` is the frequency of each character.
2. Loop by index `i`; return `i` as soon as `counts[str[i]] === 1`.
3. Return `-1` if the loop finishes.

## Complexity
Time O(n) for the two passes. Space O(k) for the count map, where `k` is the number of distinct characters.
