Implement `findKthLargest(nums, k)` returning the `k`-th largest element (by value, counting duplicates).

```js
findKthLargest([3, 2, 1, 5, 6, 4], 2)          // 5
findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) // 4
```

> Sorting descending and taking index `k - 1` is the simplest correct approach. (A heap or quickselect can do it faster for huge inputs.)
