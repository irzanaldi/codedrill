The diameter of a binary tree is the length of the longest path between any two nodes, measured in **edges**. The path may or may not pass through the root.

Nodes look like `{ val, left, right }`. Implement `diameterOfBinaryTree(root)`.

```js
diameterOfBinaryTree(null) // 0
diameterOfBinaryTree({ val: 1, left: null, right: null }) // 0
// path 4 - 2 - 1 - 3 is 3 edges long:
diameterOfBinaryTree({ val: 1,
  left: { val: 2, left: {val:4,left:null,right:null}, right: {val:5,left:null,right:null} },
  right: { val: 3, left: null, right: null } }) // 3
```

> Write a helper that returns a node's **height** (edges to its deepest leaf). While computing it, the longest path *through* that node is `leftHeight + rightHeight`. Track the max of those across all nodes in an outer variable — that's the diameter.
