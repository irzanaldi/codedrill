## Approach
A single post-order DFS that returns each node's height while, as a side effect, recording the longest path that bends at each node.

## Why it works
Any path in a tree has a highest point — the one node where it turns from going up to going down (or a straight path whose top node is that point). At that turning node, the path length in edges is exactly `leftHeight + rightHeight`, where each height counts edges down to the deepest leaf on that side. So if you consider every node as a potential turning point and take the maximum of `leftHeight + rightHeight`, you've considered every possible path — and the largest is the diameter. The helper returns `1 + max(left, right)` so parents can compute their own heights, while the outer `best` accumulates the widest bend seen. One traversal does both jobs, so it's linear rather than recomputing heights per node.

## Steps
1. Keep an outer `best = 0`.
2. `depth(node)`: if `null`, return 0.
3. Compute `l = depth(left)`, `r = depth(right)`.
4. Update `best = max(best, l + r)`.
5. Return `1 + max(l, r)`.
6. Call `depth(root)`, then return `best`.

## Complexity
Time O(n) — one visit per node. Space O(h) recursion stack, h = tree height.
