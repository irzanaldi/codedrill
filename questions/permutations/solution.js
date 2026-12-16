function permute(nums) {
  const res = []
  const backtrack = (current, remaining) => {
    if (remaining.length === 0) {
      res.push(current)
      return
    }
    for (let i = 0; i < remaining.length; i++) {
      backtrack(
        [...current, remaining[i]],
        [...remaining.slice(0, i), ...remaining.slice(i + 1)],
      )
    }
  }
  backtrack([], nums)
  return res
}
