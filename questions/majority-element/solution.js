function majorityElement(nums) {
  let count = 0
  let candidate
  for (const n of nums) {
    if (count === 0) candidate = n
    count += n === candidate ? 1 : -1
  }
  return candidate
}
