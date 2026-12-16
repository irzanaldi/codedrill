function combinationSum(candidates, target) {
  const res = []
  const backtrack = (start, remaining, current) => {
    if (remaining === 0) {
      res.push(current)
      return
    }
    if (remaining < 0) return
    for (let i = start; i < candidates.length; i++) {
      backtrack(i, remaining - candidates[i], [...current, candidates[i]])
    }
  }
  backtrack(0, target, [])
  return res
}
