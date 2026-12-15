Implement `singleNumber(nums)`. Every element appears **twice** except one, which appears once — return that one.

```js
singleNumber([2, 2, 1])       // 1
singleNumber([4, 1, 2, 1, 2]) // 4
```

> XOR is the trick: `a ^ a === 0` and `a ^ 0 === a`, so XOR-ing everything cancels the pairs — O(n) time, O(1) space.
