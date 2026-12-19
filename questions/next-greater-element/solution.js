function nextGreater(nums) {
  const result = new Array(nums.length).fill(-1)
  const stack = []
  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i]
    }
    stack.push(i)
  }
  return result
}
