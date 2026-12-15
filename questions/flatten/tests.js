test('flattens one level', () => {
  expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4])
})

test('flattens deeply nested arrays', () => {
  expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4])
})

test('leaves an already-flat array unchanged', () => {
  expect(flatten([1, 2, 3])).toEqual([1, 2, 3])
})

test('handles empty and nested-empty arrays', () => {
  expect(flatten([])).toEqual([])
  expect(flatten([[], [1, []], 2])).toEqual([1, 2])
}, { visible: false })
