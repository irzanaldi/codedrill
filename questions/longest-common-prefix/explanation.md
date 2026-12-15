## Approach
Assume the entire first string is the prefix, then repeatedly trim its last character until it is a prefix of every other string.

## Why it works
The common prefix can never be longer than the first word, so it's a safe upper bound to start from. For each word, `startsWith` checks the current candidate; if it fails, the mismatch means the trailing character cannot be shared, so dropping it is always correct. Shrinking until `startsWith` succeeds (or the prefix empties) leaves the longest string that prefixes all words seen so far.

## Steps
1. Return `''` if the array is empty; otherwise set `prefix = strs[0]`.
2. For each string, while it doesn't `startsWith(prefix)`, drop the last char; return `''` if `prefix` empties.
3. Return the surviving `prefix`.

## Complexity
Time O(n·m) — `n` strings, each compared against a prefix of length up to `m`. Space O(1) beyond the prefix.
