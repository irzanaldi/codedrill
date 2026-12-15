Implement `twoSum(nums, target)`.

Return the **indices** of the two numbers in `nums` that add up to `target`, as `[i, j]` with `i < j`. You may assume at most one such pair exists; return `[]` if there is none.

```js
twoSum([2, 7, 11, 15], 9) // [0, 1]  (2 + 7)
twoSum([3, 2, 4], 6)      // [1, 2]  (2 + 4)
twoSum([1, 2, 3], 100)    // []
```

> The brute-force double loop is O(n²). A single pass with a hash map of value→index is O(n).
