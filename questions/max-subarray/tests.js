test('finds the best contiguous run', () => {
  expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6)
})

test('handles a single element', () => {
  expect(maxSubArray([1])).toBe(1)
})

test('sums a mostly-positive array', () => {
  expect(maxSubArray([5, 4, -1, 7, 8])).toBe(23)
})

test('returns the largest element when all are negative', () => {
  expect(maxSubArray([-3, -1, -2])).toBe(-1)
}, { visible: false })
