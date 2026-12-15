test('finds a value in the middle', () => {
  expect(binarySearch([1, 3, 5, 7, 9], 5)).toBe(2)
})

test('finds the first and last values', () => {
  expect(binarySearch([1, 3, 5, 7, 9], 1)).toBe(0)
  expect(binarySearch([1, 3, 5, 7, 9], 9)).toBe(4)
})

test('returns -1 when absent', () => {
  expect(binarySearch([1, 3, 5, 7, 9], 4)).toBe(-1)
})

test('handles an empty array', () => {
  expect(binarySearch([], 1)).toBe(-1)
}, { visible: false })
