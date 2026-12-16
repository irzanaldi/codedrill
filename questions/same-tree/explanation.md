## Approach
Recurse both trees in lockstep: two trees are the same when their roots match and their left and right subtrees are each the same.

## Why it works
Equality of trees is naturally recursive. Two nodes represent equal trees exactly when (a) both are `null`, or (b) both exist, hold the same `val`, and their corresponding children are equal. Checking `p === null && q === null` first catches matching empty spots; `p === null || q === null` then catches a shape mismatch (one side ran out before the other).

## Steps
1. If both nodes are `null`, return `true`.
2. If exactly one is `null`, return `false` (shapes differ).
3. Return `p.val === q.val` AND `isSameTree(p.left, q.left)` AND `isSameTree(p.right, q.right)`.

## Complexity
Time O(n) — each node is visited once. Space O(h) for the recursion stack, where `h` is the tree height.
