test('splits by a predicate', () => {
  expect(partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([[2, 4], [1, 3]])
})

test('handles an empty array', () => {
  expect(partition([], (n) => n > 0)).toEqual([[], []])
})

test('handles everything failing', () => {
  expect(partition([1, 3], (n) => n % 2 === 0)).toEqual([[], [1, 3]])
})

test('preserves order within groups', () => {
  expect(partition([5, 6, 7, 8, 9, 10], (n) => n > 7)).toEqual([[8, 9, 10], [5, 6, 7]])
}, { visible: false })
