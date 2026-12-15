Given an array containing `n` distinct numbers taken from `0, 1, ..., n`, implement `missingNumber(nums)` to return the one that is missing.

```js
missingNumber([3, 0, 1]) // 2
missingNumber([0, 1])    // 2
missingNumber([0])       // 1
```

> The sum of `0..n` is `n(n+1)/2`. Subtract the actual sum to get the gap — O(n), O(1) space.
