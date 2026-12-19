The minimum depth of a binary tree is the number of nodes on the shortest path from the root down to the **nearest leaf** (a node with no children).

Nodes look like `{ val, left, right }`, with `null` for a missing child. Implement `minDepth(root)`.

```js
minDepth(null) // 0
minDepth({ val: 1, left: null, right: null }) // 1
// 3 has a leaf child (9) at depth 2:
minDepth({ val: 3, left: { val: 9, left: null, right: null },
           right: { val: 20, left: {val:15,left:null,right:null}, right: {val:7,left:null,right:null} } }) // 2
```

> Careful: a node with one missing child is **not** a leaf, so you can't just take `min(left, right)` — that would return 1 for a node whose only child is a deep subtree. When one side is `null`, you must descend the other side.
