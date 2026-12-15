A binary tree node is `{ val, left, right }` (children are nodes or `null`; an empty tree is `null`).

Implement `inorderTraversal(root)` returning an array of values in **inorder** sequence: left subtree, then node, then right subtree.

```js
inorderTraversal(null)                                  // []
inorderTraversal({ val: 1, left: null, right: null })   // [1]
// tree 1 with right child 2 whose left child is 3  ->  [1, 3, 2]
```
