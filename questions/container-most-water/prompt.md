Each element of `heights` is a vertical line. Implement `maxArea(heights)` returning the most water two lines can hold between them (area = shorter line × distance).

```js
maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]) // 49
maxArea([1, 1])                      // 1
maxArea([4, 3, 2, 1, 4])             // 16
```

> Start with the widest pair and move the shorter side inward — narrowing can only help if you find a taller line.
