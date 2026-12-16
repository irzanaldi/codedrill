A binary tree node is `{ val, left, right }` (children are nodes or `null`; an empty tree is `null`).

Implement `hasPathSum(root, target)` returning `true` if there is a **root-to-leaf** path whose node values add up to `target`.

```js
//       5
//      / \
//      4   8
//     /
//    11
// hasPathSum(tree, 20) -> true  (5 + 4 + 11)
```

> Subtract the current value and recurse; at a leaf, check whether the remainder equals the leaf's value.
