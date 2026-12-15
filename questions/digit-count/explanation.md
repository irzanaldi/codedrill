## Approach
Match every digit character with a global regex and count the matches.

## Why it works
`/[0-9]/g` matches one digit at a time, and the `g` flag makes `match` collect every occurrence into an array. Any non-digit — letters, spaces, `-`, `.`, `,` — simply never matches, so it is excluded. When nothing matches, `match` returns `null`, so `|| []` falls back to an empty array and `.length` gives `0` (which also covers the empty-string case).

## Complexity
Time O(n) to scan the string. Space O(n) for the match array.
