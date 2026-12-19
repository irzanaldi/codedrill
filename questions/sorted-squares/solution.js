function sortedSquares(nums) {
  const n = nums.length
  const result = new Array(n)
  let lo = 0
  let hi = n - 1
  for (let i = n - 1; i >= 0; i--) {
    if (Math.abs(nums[lo]) > Math.abs(nums[hi])) {
      result[i] = nums[lo] * nums[lo]
      lo++
    } else {
      result[i] = nums[hi] * nums[hi]
      hi--
    }
  }
  return result
}
