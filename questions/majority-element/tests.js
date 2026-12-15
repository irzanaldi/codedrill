test('finds a simple majority', () => {
  expect(majorityElement([3, 2, 3])).toBe(3)
})

test('finds the majority in a longer array', () => {
  expect(majorityElement([2, 2, 1, 1, 1, 2, 2])).toBe(2)
})

test('handles a single element', () => {
  expect(majorityElement([1])).toBe(1)
})

test('handles the majority not being contiguous', () => {
  expect(majorityElement([6, 6, 6, 7, 7])).toBe(6)
}, { visible: false })
