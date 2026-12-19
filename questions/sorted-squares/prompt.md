Given an array `nums` sorted in non-decreasing order (it may contain negatives), return a new array of the squares of each number, also sorted in non-decreasing order.

```js
sortedSquares([-4, -1, 0, 3, 10]) // [0, 1, 9, 16, 100]
sortedSquares([-7, -3, 2, 3, 11])  // [4, 9, 9, 49, 121]
sortedSquares([1, 2, 3])           // [1, 4, 9]
```

> The largest square is always at one of the two ends (most-negative or most-positive). Compare the ends by absolute value, take the bigger square, and fill the result array from the back toward the front. O(n), no sort.
