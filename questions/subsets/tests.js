test('builds the power set of three elements', () => {
  expect(subsets([1, 2, 3])).toEqual([[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]])
})

test('the empty array has one subset', () => {
  expect(subsets([])).toEqual([[]])
})

test('a single element has two subsets', () => {
  expect(subsets([0])).toEqual([[], [0]])
})

test('builds the power set of two elements', () => {
  expect(subsets([1, 2])).toEqual([[], [1], [2], [1, 2]])
}, { visible: false })
