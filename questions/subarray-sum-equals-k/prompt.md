Implement `subarraySum(nums, k)` returning the number of contiguous subarrays whose elements sum to `k`. Values may be negative.

```js
subarraySum([1, 1, 1], 2) // 2
subarraySum([1, 2, 3], 3) // 2   ([1,2] and [3])
```

> Track running prefix sums in a map. A subarray sums to `k` whenever `prefix - k` has been seen before — O(n).
