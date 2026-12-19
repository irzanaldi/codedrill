Given a sorted array of distinct integers `nums` and a `target`, return the index of the target if present. If not, return the index where it would be inserted to keep the array sorted.

```js
searchInsert([1, 3, 5, 6], 5) // 2 (found)
searchInsert([1, 3, 5, 6], 2) // 1 (insert between 1 and 3)
searchInsert([1, 3, 5, 6], 7) // 4 (append at end)
searchInsert([1, 3, 5, 6], 0) // 0 (prepend)
```

> Binary search. When the loop ends without finding the target, the low pointer has landed exactly on the insertion point — return it. Must be O(log n), so no linear scan.
