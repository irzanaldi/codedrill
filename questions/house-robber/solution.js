function rob(nums) {
  let prev = 0
  let curr = 0
  for (const n of nums) {
    const next = Math.max(curr, prev + n)
    prev = curr
    curr = next
  }
  return curr
}
