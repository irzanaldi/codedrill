## Approach
Recursion, with special handling when a node has exactly one child so that only paths ending at a real leaf are counted.

## Why it works
A leaf is a node with **both** children `null`. The naive `1 + min(left, right)` is wrong because a `null` child reports depth 0, so a node with one child and one `null` would get depth 1 — pretending the `null` side is a leaf. The fix: if `left` is `null`, the only downward path goes right, so return `1 + minDepth(right)`; symmetrically for a missing right child. Only when both children exist do you take the minimum of the two. The base case `root === null` returns 0, which is correct for an empty tree and harmless because the one-child guards ensure you never recurse into a `null` as if it were a valid shortest path.

## Steps
1. If `root` is `null`, return 0.
2. If `left` is `null`, return `1 + minDepth(right)`.
3. If `right` is `null`, return `1 + minDepth(left)`.
4. Otherwise return `1 + min(minDepth(left), minDepth(right))`.

## Complexity
Time O(n) — visits each node once. Space O(h) recursion stack, h = tree height.
