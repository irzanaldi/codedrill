test('finds the 2nd largest', () => {
  expect(findKthLargest([3, 2, 1, 5, 6, 4], 2)).toBe(5)
})

test('counts duplicates by value', () => {
  expect(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)).toBe(4)
})

test('handles a single element', () => {
  expect(findKthLargest([1], 1)).toBe(1)
})

test('finds a middle rank', () => {
  expect(findKthLargest([7, 6, 5, 4, 3, 2, 1], 5)).toBe(3)
}, { visible: false })
