function missingNumber(nums) {
  const n = nums.length
  const expected = (n * (n + 1)) / 2
  const actual = nums.reduce((sum, x) => sum + x, 0)
  return expected - actual
}
