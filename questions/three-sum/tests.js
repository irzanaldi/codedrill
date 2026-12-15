test('finds unique zero-sum triplets', () => {
  expect(threeSum([-1, 0, 1, 2, -1, -4])).toEqual([[-1, -1, 2], [-1, 0, 1]])
})

test('returns empty when no triplet sums to zero', () => {
  expect(threeSum([0, 1, 1])).toEqual([])
})

test('handles all zeros', () => {
  expect(threeSum([0, 0, 0])).toEqual([[0, 0, 0]])
})

test('dedupes across repeated values', () => {
  expect(threeSum([-2, 0, 1, 1, 2])).toEqual([[-2, 0, 2], [-2, 1, 1]])
}, { visible: false })
