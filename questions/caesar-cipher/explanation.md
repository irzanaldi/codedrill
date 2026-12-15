## Approach
Shift each letter within its own alphabet using modular arithmetic: map the character to a 0–25 position, add the normalized shift, and wrap with `% 26`.

## Why it works
`((shift % 26) + 26) % 26` folds any shift — negative or larger than 26 — into the range `0–25`, so one formula handles every case. Subtracting `base` (`65` for uppercase, `97` for lowercase) turns the character into a 0-based index; `% 26` wraps `z` back to `a`; adding `base` restores the correct code and preserves case. The regex `/[a-z]/gi` only matches letters, so digits, spaces, and punctuation pass through untouched.

## Steps
1. Normalize the shift into `s = ((shift % 26) + 26) % 26`.
2. For each matched letter, pick `base` from its case.
3. Compute `((charCodeAt(0) - base + s) % 26) + base` and convert back with `String.fromCharCode`.

## Complexity
Time O(n), Space O(n) for the output string.
