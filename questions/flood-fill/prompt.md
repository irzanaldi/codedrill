Implement `floodFill(image, sr, sc, newColor)`. `image` is a 2D grid of numbers. Starting at `(sr, sc)`, repaint that pixel and every pixel connected to it (up/down/left/right) that shares the **original** color, then return the image.

```js
floodFill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2)
// [[2, 2, 2], [2, 2, 0], [2, 0, 1]]
```

> If the start pixel already has `newColor`, return immediately — otherwise the recursion never stops.
