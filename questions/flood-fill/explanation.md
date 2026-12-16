## Approach
Depth-first search from the start pixel, repainting every reachable pixel that still holds the original color.

## Why it works
Connected same-colored pixels form one region. DFS from the seed visits exactly that region because the recursion only steps onto neighbors whose color equals the captured `start`. Overwriting each pixel to `newColor` as you enter doubles as the "visited" mark, so you never revisit. Capturing `start` **before** any change matters — otherwise after the first repaint the test would compare against the new color.

## Steps
1. Read `start = image[sr][sc]`. If `start === newColor`, return the image unchanged (prevents infinite recursion).
2. DFS `fill(r, c)`: stop if out of bounds or `image[r][c] !== start`.
3. Set `image[r][c] = newColor`, then recurse up, down, left, right.

## Complexity
Time O(rows x cols) — each pixel is touched at most once. Space O(rows x cols) worst case for the recursion stack.
