## Approach
A recursive depth-first walk that, at every node, visits the left subtree, records the node's value, then visits the right subtree.

## Why it works
Inorder is defined as left -> node -> right, and the recursion applies that exact order at every node. Because a node's value is pushed only after its entire left subtree has been emitted and before any of its right subtree, values leave in correct inorder position. A `null` child hits the base case and returns immediately, so empty branches contribute nothing.

## Steps
1. Keep a result array `res`.
2. Define `walk(node)`: if `node` is `null`, return; otherwise `walk(node.left)`, push `node.val`, then `walk(node.right)`.
3. Call `walk(root)` and return `res`.

Trace node `1` whose right child `2` has left child `3`: `walk(1)` -> left is null, push `1`, `walk(2)` -> `walk(3)` pushes `3`, then push `2`. Result `[1, 3, 2]`.

## Complexity
Time O(n) — each node visited once. Space O(h) — recursion stack for height `h`, up to O(n) if the tree is skewed.
