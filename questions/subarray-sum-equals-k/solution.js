function subarraySum(nums, k) {
  const counts = new Map()
  counts.set(0, 1)
  let sum = 0
  let total = 0
  for (const n of nums) {
    sum += n
    if (counts.has(sum - k)) total += counts.get(sum - k)
    counts.set(sum, (counts.get(sum) || 0) + 1)
  }
  return total
}
