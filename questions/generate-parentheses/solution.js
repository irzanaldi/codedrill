function generateParenthesis(n) {
  const res = []
  const backtrack = (curr, open, close) => {
    if (curr.length === 2 * n) {
      res.push(curr)
      return
    }
    if (open < n) backtrack(curr + '(', open + 1, close)
    if (close < open) backtrack(curr + ')', open, close + 1)
  }
  backtrack('', 0, 0)
  return res
}
