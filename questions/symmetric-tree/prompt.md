A binary tree node is `{ val, left, right }` (children are nodes or `null`; an empty tree is `null`).

Implement `isSymmetric(root)` returning `true` if the tree is a mirror image of itself around its center.

```js
//     1            1
//    / \          / \
//   2   2        2   2
//  / \ / \        \   \
// 3  4 4  3      3     3
// symmetric -> true ; second -> false
```

> Compare the left subtree against the right subtree as mirrors.
