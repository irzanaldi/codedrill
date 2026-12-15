## Approach
Trim the string, split it into words on runs of whitespace, reverse the resulting array, and join it back together with single spaces.

## Why it works
`str.trim()` removes leading/trailing whitespace so no empty tokens appear at the ends, and splitting on the regex `/\s+/` treats any run of whitespace as a single separator — collapsing the gaps. `reverse()` flips the order of the words (not the letters within them), and `join(' ')` guarantees single-spaced output.

## Complexity
Time O(n) to scan, split, and rebuild. Space O(n) for the word array and result string.
