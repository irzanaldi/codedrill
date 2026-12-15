## Approach
Recursively mirror each subtree, then swap the current node's two children, and return the node.

## Why it works
Mirroring a tree means that at every node the left and right children trade places and each child subtree is itself mirrored. The recursion inverts both subtrees first (post-order), then assigns `root.left = right` and `root.right = left`, performing the swap at this node. Since every node performs that swap exactly once, the whole structure is reflected. The base case `null -> null` stops at empty branches.

## Steps
1. If `root` is `null`, return `null`.
2. Recurse: `left = invertTree(root.left)`, `right = invertTree(root.right)`.
3. Swap: `root.left = right`, `root.right = left`; return `root`.

Trace node `2` with children `1` and `3`: both recurse to themselves, then `2.left = 3` and `2.right = 1`. Applied at every node, `4(2, 7)` becomes `4(7, 2)` with each pair flipped.

## Complexity
Time O(n) — each node processed once. Space O(h) — recursion stack for height `h`, up to O(n) if the tree is skewed.
