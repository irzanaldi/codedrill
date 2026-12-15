## Approach
Bottom-up dynamic programming over a 2D table where `dp[i][j]` is the Levenshtein distance between the first `i` characters of `a` and the first `j` characters of `b`.

## Why it works
Turning an empty prefix into a length-`j` string needs `j` inserts (and symmetrically for deletes), which seeds the first row and column. For any other cell, if `a[i-1] === b[j-1]` the last characters align for free, so the cost equals the diagonal `dp[i-1][j-1]`. Otherwise one edit is spent on the best of three sub-problems: delete (`dp[i-1][j]`), insert (`dp[i][j-1]`), or replace (`dp[i-1][j-1]`).

## Steps
1. Initialize `dp[i][0] = i` and `dp[0][j] = j`.
2. Fill row by row: equal chars copy the diagonal; otherwise `1 + Math.min(up, left, diagonal)`.
3. The answer is `dp[m][n]`.

## Complexity
Time O(m·n) — every cell filled once. Space O(m·n) for the table.
