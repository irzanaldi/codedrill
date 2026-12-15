## Approach
Lowercase the entire string, split it into words on single spaces, uppercase the first character of each word, and join the words back together.

## Why it works
Lowercasing up front normalizes mixed-case input like `'QUICK'`, so re-capitalizing just the first letter yields `'Quick'`. Mapping over the split array with `w[0].toUpperCase() + w.slice(1)` capitalizes each word's head while keeping the rest. The `w ? ... : w` guard skips empty tokens (from an empty string or adjacent spaces) so `w[0]` is never read on `undefined`.

## Steps
1. `str.toLowerCase().split(' ')` → lowercase words.
2. `.map(w => w ? w[0].toUpperCase() + w.slice(1) : w)` capitalizes each non-empty word.
3. `.join(' ')` restores the spaces. `'the QUICK brown fox'` → `'The Quick Brown Fox'`.

## Complexity
Time O(n), Space O(n) for the word array and rebuilt string.
