## Approach
Straightforward recursion: a tree's size is itself plus the sizes of its left and right subtrees.

## Why it works
Every node in the tree is either the root or lives in exactly one of its two subtrees — the subtrees are disjoint and together cover everything below the root. So `count(root) = 1 + count(left) + count(right)` counts each node exactly once with no overlap. The recursion bottoms out at `null`, which contributes 0, correctly handling empty trees and missing children. This is a post-order traversal in disguise: both children are fully counted before their parent returns.

## Steps
1. If `root` is `null`, return 0.
2. Otherwise return `1 + countNodes(left) + countNodes(right)`.

## Complexity
Time O(n) — each node contributes one addition. Space O(h) recursion stack, h = tree height.
