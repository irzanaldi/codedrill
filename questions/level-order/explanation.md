## Approach
Breadth-first search, but process the queue one full level at a time so you can group values by depth.

## Why it works
If you hold exactly one level's nodes in `queue`, then every child of those nodes belongs to the next level. Draining the whole current queue into a `level` array while collecting children into `next` cleanly separates depths — no per-node depth bookkeeping needed. Repeating until the queue is empty visits each node once in left-to-right order.

## Steps
1. `null` tree → `[]`.
2. Start `queue = [root]`.
3. While `queue` is non-empty: push every node's `val` into `level`, every existing child into `next`.
4. Push `level` into the result, then set `queue = next`.

## Complexity
Time O(n) — each node enqueued and dequeued once. Space O(n) for the queue and output (up to a full level at once).
