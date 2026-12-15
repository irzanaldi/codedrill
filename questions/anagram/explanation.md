## Approach
Normalize both strings into a canonical form — lowercased, spaces stripped, letters sorted — and check whether the two canonical strings are identical.

## Why it works
Two strings are anagrams exactly when they contain the same characters with the same frequencies. Sorting discards order, so any two anagrams collapse to the same string. `toLowerCase()` makes the comparison case-insensitive, and `replace(/\s/g, '')` removes spaces so they are ignored.

## Steps
1. For each string, lowercase it, strip whitespace, then `split('').sort().join('')` to sort its characters.
2. Compare the two normalized strings with `===`.

## Complexity
Time O(n log n) — dominated by sorting each string. Space O(n) for the split/sorted arrays.
