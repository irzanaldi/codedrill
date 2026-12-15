Houses on a street each hold some money (`nums[i]`). You can't rob two **adjacent** houses. Implement `rob(nums)` returning the maximum you can take.

```js
rob([1, 2, 3, 1])    // 4   (house 0 + house 2)
rob([2, 7, 9, 3, 1]) // 12  (houses 0 + 2 + 4)
```

> At each house: either skip it (keep the previous best) or take it plus the best from two houses back.
