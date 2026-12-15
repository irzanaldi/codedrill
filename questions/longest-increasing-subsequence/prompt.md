Implement `lengthOfLIS(nums)` returning the length of the longest **strictly increasing** subsequence (elements need not be contiguous).

```js
lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]) // 4   (2, 3, 7, 101)
lengthOfLIS([0, 1, 0, 3, 2, 3])           // 4
lengthOfLIS([7, 7, 7, 7])                 // 1
```

> `dp[i]` = longest increasing subsequence ending at `i`. For each `i`, scan earlier smaller elements. O(n²).
