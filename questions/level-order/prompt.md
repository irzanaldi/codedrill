A binary tree node is `{ val, left, right }` (children are nodes or `null`; an empty tree is `null`).

Implement `levelOrder(root)` returning an array of levels, each level an array of values from left to right (breadth-first).

```js
//    3
//   / \
//   9  20
//     /  \
//    15   7
// levelOrder(tree) -> [[3], [9, 20], [15, 7]]
```

> Process the tree one level at a time: collect the current level's values, then build the next level from their children.
