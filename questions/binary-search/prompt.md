Implement `binarySearch(arr, target)` for a **sorted ascending** array. Return the index of `target`, or `-1` if it is not present.

```js
binarySearch([1, 3, 5, 7, 9], 5) // 2
binarySearch([1, 3, 5, 7, 9], 1) // 0
binarySearch([1, 3, 5, 7, 9], 4) // -1
```

> Halve the search range each step: O(log n).
