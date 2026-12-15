test('finds the max area', () => {
  expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49)
})

test('handles the minimal case', () => {
  expect(maxArea([1, 1])).toBe(1)
})

test('uses the outer tall lines', () => {
  expect(maxArea([4, 3, 2, 1, 4])).toBe(16)
})

test('handles a small dip', () => {
  expect(maxArea([1, 2, 1])).toBe(2)
}, { visible: false })
