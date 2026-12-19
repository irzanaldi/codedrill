Count the total number of nodes in a binary tree. Nodes look like `{ val, left, right }`, with `null` for a missing child. Implement `countNodes(root)`.

```js
countNodes(null) // 0
countNodes({ val: 1, left: null, right: null }) // 1
countNodes({ val: 1, left: {val:2,left:null,right:null}, right: {val:3,left:null,right:null} }) // 3
```

> A tree's node count is 1 (itself) plus the counts of its two subtrees. An empty tree (`null`) has 0 nodes — that's your base case.
