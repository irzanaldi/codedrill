Given an elevation map where `heights[i]` is the bar width-1 height, implement `trap(heights)` returning how many units of rain water are trapped between the bars.

```js
trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) // 6
trap([4, 2, 0, 3, 2, 5])                    // 9
```

> Water above each bar = min(tallest-to-left, tallest-to-right) − its own height. A two-pointer sweep does it in O(n), O(1) space.
