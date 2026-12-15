test('counts overlapping subarrays', () => {
  expect(subarraySum([1, 1, 1], 2)).toBe(2)
})

test('counts non-overlapping subarrays', () => {
  expect(subarraySum([1, 2, 3], 3)).toBe(2)
})

test('counts a single matching element', () => {
  expect(subarraySum([1], 1)).toBe(1)
})

test('handles negatives and zero sums', () => {
  expect(subarraySum([1, -1, 0], 0)).toBe(3)
}, { visible: false })
