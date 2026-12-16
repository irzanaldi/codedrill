function maxAreaOfIsland(grid) {
  if (grid.length === 0) return 0
  const rows = grid.length
  const cols = grid[0].length
  const area = (r, c) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== 1) return 0
    grid[r][c] = 0
    return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)
  }
  let best = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) best = Math.max(best, area(r, c))
    }
  }
  return best
}
