## Approach
Trim the string; if nothing remains, it has zero words, otherwise split on runs of whitespace and count the pieces.

## Why it works
Trimming removes leading/trailing whitespace, which would otherwise create phantom empty tokens at the edges (the `" hello".split(' ')` → `['', 'hello']` trap). The explicit `trimmed === ''` check handles empty or all-whitespace input, since splitting `''` returns `['']` — length `1`, not `0`. Splitting on `/\s+/` collapses any whitespace run into a single separator, so `"a    b"` counts as `2`.

## Complexity
Time O(n) to trim, split, and count. Space O(n) for the array of words.
