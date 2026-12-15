Implement `mergeIntervals(intervals)` that merges all overlapping intervals `[start, end]` and returns them sorted by start. Intervals that touch (e.g. `[1,4]` and `[4,5]`) merge too.

```js
mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]) // [[1, 6], [8, 10], [15, 18]]
mergeIntervals([[1, 4], [4, 5]])                     // [[1, 5]]
```

> Sort by start, then sweep: extend the current interval's end while the next one overlaps, otherwise start a new one.
