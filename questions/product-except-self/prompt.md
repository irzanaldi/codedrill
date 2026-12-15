Implement `productExceptSelf(nums)` so that `output[i]` is the product of every element **except** `nums[i]`. Don't use division.

```js
productExceptSelf([1, 2, 3, 4]) // [24, 12, 8, 6]
productExceptSelf([2, 3])       // [3, 2]
```

> Make one left-to-right pass accumulating the prefix product, then a right-to-left pass for the suffix — O(n), no division.
