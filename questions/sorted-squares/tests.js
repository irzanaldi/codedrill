test('handles a mix of negatives and positives', () => {
  expect(sortedSquares([-4, -1, 0, 3, 10])).toEqual([0, 1, 9, 16, 100])
})

test('produces duplicate squares in order', () => {
  expect(sortedSquares([-7, -3, 2, 3, 11])).toEqual([4, 9, 9, 49, 121])
})

test('handles an all-positive array', () => {
  expect(sortedSquares([1, 2, 3])).toEqual([1, 4, 9])
})

test('handles an all-negative array', () => {
  expect(sortedSquares([-5, -3, -1])).toEqual([1, 9, 25])
}, { visible: false })
