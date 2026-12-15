function subsets(nums) {
  let res = [[]]
  for (const n of nums) {
    res = res.concat(res.map((s) => [...s, n]))
  }
  return res
}
