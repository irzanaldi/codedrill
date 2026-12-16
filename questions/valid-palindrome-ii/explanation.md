## Approach
Two pointers closing inward. While characters match, keep going. On the first mismatch, spend your single allowed deletion by skipping either the left or the right character, then check if what remains is a clean palindrome.

## Why it works
A string is a palindrome when outer pairs match all the way in. If every pair matches, no deletion is needed. At the first mismatch `s[lo] !== s[hi]`, the offending character must be either `s[lo]` or `s[hi]` — there's no third option within one deletion. So the answer is "is `s[lo+1..hi]` a palindrome OR is `s[lo..hi-1]` a palindrome". Both sub-checks run without further deletions because the budget is already spent.

## Steps
1. Move `lo`/`hi` inward while `s[lo] === s[hi]`.
2. On a mismatch, return `isPal(lo + 1, hi) || isPal(lo, hi - 1)`.
3. If the pointers cross with no mismatch, it was already a palindrome → `true`.

## Complexity
Time O(n) — one scan, plus at most one extra O(n) palindrome check. Space O(1).
