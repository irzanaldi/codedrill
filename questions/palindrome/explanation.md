## Approach
Normalize the string — lowercase it and strip every non-alphanumeric character — then check whether the cleaned string equals its own reverse.

## Why it works
A palindrome reads the same in both directions, so once the noise (case, spaces, punctuation) is removed via `toLowerCase()` and `replace(/[^a-z0-9]/g, '')`, the remaining text must mirror itself. Building the reverse with `clean.split('').reverse().join('')` and comparing with `===` is a direct test of that symmetry. An empty cleaned string equals its (empty) reverse, so it correctly counts as a palindrome.

## Complexity
Time O(n) to clean, reverse, and compare. Space O(n) for the cleaned string and its reversed copy.
