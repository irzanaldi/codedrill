function floodFill(image, sr, sc, newColor) {
  const start = image[sr][sc]
  if (start === newColor) return image
  const rows = image.length
  const cols = image[0].length
  const fill = (r, c) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || image[r][c] !== start) return
    image[r][c] = newColor
    fill(r + 1, c)
    fill(r - 1, c)
    fill(r, c + 1)
    fill(r, c - 1)
  }
  fill(sr, sc)
  return image
}
