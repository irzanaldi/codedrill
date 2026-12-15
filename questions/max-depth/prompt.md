A binary tree node is `{ val, left, right }`, where `left` and `right` are child nodes or `null`. An empty tree is `null`.

Implement `maxDepth(root)` returning the number of nodes along the longest root-to-leaf path.

```js
maxDepth(null)                                   // 0
maxDepth({ val: 1, left: null, right: null })    // 1
// tree:   3
//        / \
//       9  20       -> 3
//          / \
//         15  7
```

> Depth of a node = 1 + the deeper of its two subtrees.
