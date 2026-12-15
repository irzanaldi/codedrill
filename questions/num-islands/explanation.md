## Approach
Scan every cell; each time you hit unvisited land, count one island and flood-fill (DFS) its entire connected region to `'0'` so it is never counted again.

## Why it works
A DFS launched from a land cell reaches exactly the cells connected to it through up/down/left/right land — that is, one whole island — and sinks each to `'0'` as it goes. So the outer scan increments `count` once per connected component: later cells of an already-counted island are now `'0'` and get skipped. The guard (`r`/`c` out of bounds, or `grid[r][c] !== '1'`) stops the recursion at edges, water, and already-sunk land.

## Steps
1. For each cell `(r, c)` that is `'1'`, increment `count` and call `sink(r, c)`.
2. `sink`: if out of bounds or not `'1'`, return; otherwise set `grid[r][c] = '0'` and recurse into all four neighbors.
3. Return `count`.

Trace the 3x3 example: land at `(0,0)` sinks connected `(0,1)` and `(1,0)` (island 1); the lone `(2,2)` is island 2, giving `2`.

## Complexity
Time O(rows x cols) — each cell visited O(1) times. Space O(rows x cols) — DFS stack in the worst case (all land).
