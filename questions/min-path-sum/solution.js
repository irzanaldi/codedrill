function minPathSum(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const dp = grid.map((row) => [...row])
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 && c === 0) continue
      const fromTop = r > 0 ? dp[r - 1][c] : Infinity
      const fromLeft = c > 0 ? dp[r][c - 1] : Infinity
      dp[r][c] += Math.min(fromTop, fromLeft)
    }
  }
  return dp[rows - 1][cols - 1]
}
