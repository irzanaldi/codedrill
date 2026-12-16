## Approach
Walk down the tree carrying the remaining target. Subtract each node's value as you descend; a path succeeds when you land on a leaf whose value equals the leftover.

## Why it works
A root-to-leaf path sums to `target` exactly when, after subtracting the root, some root-to-leaf path in a child sums to `target - root.val`. Recursion mirrors that definition. The leaf check (`left === null && right === null`) is essential — you may only conclude at a leaf, not at an internal node that happens to hit zero.

## Steps
1. `null` tree → `false` (no path).
2. At a leaf, return `root.val === target`.
3. Otherwise recurse into both children with `target - root.val`, returning `true` if either succeeds.

## Complexity
Time O(n) — each node visited once. Space O(h) for the recursion stack.
