function sortColors(nums) {
  let lo = 0
  let mid = 0
  let hi = nums.length - 1
  while (mid <= hi) {
    if (nums[mid] === 0) {
      const t = nums[lo]
      nums[lo] = nums[mid]
      nums[mid] = t
      lo++
      mid++
    } else if (nums[mid] === 2) {
      const t = nums[hi]
      nums[hi] = nums[mid]
      nums[mid] = t
      hi--
    } else {
      mid++
    }
  }
  return nums
}
