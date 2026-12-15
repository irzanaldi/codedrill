Implement `threeSum(nums)` returning all **unique** triplets `[a, b, c]` that sum to zero. Each triplet must be sorted ascending, and the result ordered by first element then second. No duplicate triplets.

```js
threeSum([-1, 0, 1, 2, -1, -4]) // [[-1, -1, 2], [-1, 0, 1]]
threeSum([0, 1, 1])             // []
threeSum([0, 0, 0])             // [[0, 0, 0]]
```

> Sort first, then for each index run a two-pointer scan over the rest. Skip duplicate values to avoid repeat triplets — O(n²).
