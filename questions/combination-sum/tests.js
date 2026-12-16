test('finds combinations with reuse', () => {
  expect(combinationSum([2, 3, 6, 7], 7)).toEqual([[2, 2, 3], [7]])
})

test('finds all combinations for a larger target', () => {
  expect(combinationSum([2, 3, 5], 8)).toEqual([[2, 2, 2, 2], [2, 3, 3], [3, 5]])
})

test('returns empty when nothing sums to target', () => {
  expect(combinationSum([2], 1)).toEqual([])
})

test('finds a single two-candidate combination', () => {
  expect(combinationSum([3, 5], 8)).toEqual([[3, 5]])
}, { visible: false })
