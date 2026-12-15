test('finds the LIS length', () => {
  expect(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])).toBe(4)
})

test('handles interleaved values', () => {
  expect(lengthOfLIS([0, 1, 0, 3, 2, 3])).toBe(4)
})

test('all equal values give length 1', () => {
  expect(lengthOfLIS([7, 7, 7, 7])).toBe(1)
})

test('an empty array has length 0', () => {
  expect(lengthOfLIS([])).toBe(0)
}, { visible: false })
