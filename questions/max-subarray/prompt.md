Implement `maxSubArray(nums)` that returns the largest sum of any **contiguous** subarray (at least one element).

```js
maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]) // 6  ([4, -1, 2, 1])
maxSubArray([1])                             // 1
maxSubArray([5, 4, -1, 7, 8])                // 23
```

> Kadane's algorithm solves this in one pass, O(n): at each element keep the better of "start fresh here" vs "extend the running sum".
