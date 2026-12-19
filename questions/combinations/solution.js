function combine(n, k) {
  const res = []
  const backtrack = (start, current) => {
    if (current.length === k) {
      res.push(current)
      return
    }
    for (let i = start; i <= n; i++) {
      backtrack(i + 1, [...current, i])
    }
  }
  backtrack(1, [])
  return res
}
