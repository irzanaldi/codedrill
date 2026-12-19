test('returns the index when the target exists', () => {
  expect(searchInsert([1, 3, 5, 6], 5)).toBe(2)
})

test('returns the insertion point in the middle', () => {
  expect(searchInsert([1, 3, 5, 6], 2)).toBe(1)
})

test('inserts past the end', () => {
  expect(searchInsert([1, 3, 5, 6], 7)).toBe(4)
})

test('inserts before the start', () => {
  expect(searchInsert([1, 3, 5, 6], 0)).toBe(0)
}, { visible: false })
