test('merges two sorted arrays', () => {
  expect(mergeSorted([1, 3, 5], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6])
})

test('handles an empty first array', () => {
  expect(mergeSorted([], [1, 2])).toEqual([1, 2])
})

test('handles an empty second array', () => {
  expect(mergeSorted([1, 2], [])).toEqual([1, 2])
})

test('keeps duplicate values', () => {
  expect(mergeSorted([1, 1], [1])).toEqual([1, 1, 1])
}, { visible: false })
