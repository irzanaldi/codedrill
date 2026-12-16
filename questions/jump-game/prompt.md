Each `nums[i]` is the maximum jump length from index `i`. Starting at index `0`, implement `canJump(nums)` returning `true` if you can reach the last index.

```js
canJump([2, 3, 1, 1, 4]) // true
canJump([3, 2, 1, 0, 4]) // false  (stuck at index 3)
canJump([0])             // true  (already at the end)
```

> Track the farthest index reachable so far; if you ever stand beyond it, you're stuck.
