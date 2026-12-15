test('merges and dedupes', () => {
  expect(union([1, 2], [2, 3])).toEqual([1, 2, 3])
})

test('handles an empty first array', () => {
  expect(union([], [1])).toEqual([1])
})

test('dedupes within a single array too', () => {
  expect(union([1, 1, 2], [2, 3])).toEqual([1, 2, 3])
})

test('preserves first-seen order', () => {
  expect(union([3, 2, 1], [1, 4])).toEqual([3, 2, 1, 4])
}, { visible: false })
