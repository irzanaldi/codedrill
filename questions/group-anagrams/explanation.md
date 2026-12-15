## Approach
Bucket the words in a `Map` keyed by each word's letters sorted into a canonical string, so all anagrams land in the same bucket.

## Why it works
Anagrams share the same multiset of letters, so sorting their characters produces an identical key (`'eat'`, `'tea'`, and `'ate'` all become `'aet'`). A `Map` preserves insertion order, so groups come out in the order their first member appeared, and `push` keeps each group in input order — exactly what the problem requires.

## Steps
1. For each word, compute `key = s.split('').sort().join('')`.
2. Create the bucket if absent, then push the word into `groups.get(key)`.
3. Return `[...groups.values()]`.

## Complexity
Time O(n·k log k) — sorting each of `n` words of length up to `k`. Space O(n·k) for the stored words and keys.
