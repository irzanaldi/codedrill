## Approach
Symmetry is a property of two subtrees being mirrors, so compare the root's left and right subtrees with a helper `mirror(a, b)` that walks them in opposite directions.

## Why it works
Two subtrees mirror each other when their roots are equal AND `a`'s left mirrors `b`'s right AND `a`'s right mirrors `b`'s left. That outer-vs-outer, inner-vs-inner pairing is exactly what makes the whole tree reflect across its center. Base cases: two `null`s mirror; one `null` and one node do not.

## Steps
1. An empty tree is symmetric — return `true`.
2. Otherwise call `mirror(root.left, root.right)`.
3. In `mirror(a, b)`: both `null` → `true`; one `null` → `false`; else `a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left)`.

## Complexity
Time O(n) — every node is compared once. Space O(h) for the recursion stack.
