## Approach
A node's depth is `1` plus the greater of its two subtree depths; recurse down, with an empty tree counting as `0`.

## Why it works
The longest root-to-leaf path through a node continues into whichever child subtree is deeper, and the node itself adds one to that length — hence `1 + max(left, right)`. The base case `null -> 0` makes a leaf (both children `null`) return `1 + max(0, 0) = 1`, which is correct, and the `max` ensures the count always follows the deeper branch at every level.

## Steps
1. If `root` is `null`, return `0`.
2. Otherwise return `1 + Math.max(maxDepth(root.left), maxDepth(root.right))`.

Trace tree `3 -> (9, 20 -> (15, 7))`: leaves `9, 15, 7` each return `1`; node `20` returns `1 + max(1, 1) = 2`; root `3` returns `1 + max(1, 2) = 3`.

## Complexity
Time O(n) — each node visited once. Space O(h) — recursion stack for height `h`, up to O(n) if the tree is skewed.
