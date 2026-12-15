## Approach
After confirming the lengths match, test whether `b` appears as a substring of `a + a`.

## Why it works
Every rotation of `a` is formed by cutting `a` at some index and swapping the two parts. Concatenating `a` with itself lays out all of those cut-and-wrap possibilities contiguously, so each rotation is exactly one substring of `a + a`. The length guard rejects strings that share characters but differ in size, and stops a shorter `b` from matching spuriously.

## Steps
1. If `a.length !== b.length`, return `false`.
2. Return `(a + a).includes(b)`.

Example: `a = 'abcde'` → `a + a = 'abcdeabcde'`, which contains the rotation `'cdeab'`.

## Complexity
Time O(n) for the substring search. Space O(n) to build `a + a`.
