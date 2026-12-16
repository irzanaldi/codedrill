## Approach
Same flood-fill as counting islands, but the DFS **returns the size** of the island it sinks, and you track the maximum across all starts.

## Why it works
Each land cell belongs to exactly one island. Starting a DFS on an unvisited land cell and sinking it (setting to `0`) as you go means every island is measured once. The recurrence `area = 1 + area(up) + area(down) + area(left) + area(right)` sums the current cell plus everything reachable from it. Sinking prevents double-counting, so the four recursive calls can't re-enter cells already counted.

## Steps
1. For each cell, if it's land (`1`), run `area(r, c)` and update `best`.
2. `area(r, c)`: return `0` if out of bounds or water.
3. Otherwise sink it to `0` and return `1 + ` the areas of its four neighbors.

## Complexity
Time O(rows x cols) — every cell is visited at most once. Space O(rows x cols) worst case for the recursion stack.
