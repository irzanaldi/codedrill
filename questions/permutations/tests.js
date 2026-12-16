test('permutes three elements in order', () => {
  expect(permute([1, 2, 3])).toEqual([
    [1, 2, 3],
    [1, 3, 2],
    [2, 1, 3],
    [2, 3, 1],
    [3, 1, 2],
    [3, 2, 1],
  ])
})

test('permutes two elements', () => {
  expect(permute([0, 1])).toEqual([[0, 1], [1, 0]])
})

test('a single element has one permutation', () => {
  expect(permute([1])).toEqual([[1]])
})

test('an empty array has one (empty) permutation', () => {
  expect(permute([])).toEqual([[]])
}, { visible: false })
