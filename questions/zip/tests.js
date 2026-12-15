test('pairs elements by index', () => {
  expect(zip([1, 2, 3], ['a', 'b', 'c'])).toEqual([[1, 'a'], [2, 'b'], [3, 'c']])
})

test('stops at the shorter array', () => {
  expect(zip([1, 2], [9])).toEqual([[1, 9]])
})

test('empty input yields an empty array', () => {
  expect(zip([], [1, 2])).toEqual([])
}, { visible: false })
