A binary tree node is `{ val, left, right }` (children are nodes or `null`; an empty tree is `null`).

Implement `isSameTree(p, q)` returning `true` if the two trees have the same structure and the same values at every node.

```js
isSameTree({ val: 1, left: null, right: null }, { val: 1, left: null, right: null }) // true
// same shape, same values -> true; any difference -> false
```
