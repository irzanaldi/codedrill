## Approach
The count of paths to a cell equals paths from the cell above plus paths from the cell on its left. Compress the grid into a single row updated left to right, one grid row at a time.

## Why it works
The robot's last move into `(i, j)` came either from above or from the left, and those path sets are disjoint, so their counts add. In the 1D `row`, just before updating `row[j]` it still holds the value from the row above, while `row[j - 1]` was already updated this pass and holds the cell to the left. Thus `row[j] += row[j - 1]` computes above + left. The first row and first column are all `1`, since there is exactly one straight path along an edge — the `fill(1)` and starting `j` at 1 encode that.

## Steps
1. Make `row` of length `n`, all `1` (the top row).
2. For each later grid row `i`, for `j` from `1`: `row[j] += row[j - 1]`.
3. Return `row[n - 1]`.

Trace `m = 3, n = 2`: `[1,1] -> [1,2] -> [1,3]`; answer `3`.

## Complexity
Time O(m x n). Space O(n) — one row.
