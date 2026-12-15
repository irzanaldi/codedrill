Implement `mergeSorted(a, b)` that merges two arrays **sorted ascending** into one sorted array.

```js
mergeSorted([1, 3, 5], [2, 4, 6]) // [1, 2, 3, 4, 5, 6]
mergeSorted([], [1, 2])           // [1, 2]
mergeSorted([1, 2], [])           // [1, 2]
```

> Walk both arrays with two pointers, always taking the smaller head — O(n + m).
