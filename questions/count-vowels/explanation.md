## Approach
Match every vowel in the string with a global, case-insensitive regex and return how many matches there are.

## Why it works
`/[aeiou]/gi` matches a single vowel; the `g` flag makes `match` return an array of all occurrences, and `i` makes it case-insensitive so `A` counts like `a`. When there are no vowels, `match` returns `null`, so `|| []` substitutes an empty array and `.length` safely yields `0`.

## Complexity
Time O(n) to scan the string. Space O(n) for the array of matches.
