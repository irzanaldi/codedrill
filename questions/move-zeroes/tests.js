test('moves zeroes to the end, preserving order', () => {
  expect(moveZeroes([0, 1, 0, 3, 12])).toEqual([1, 3, 12, 0, 0])
})

test('handles leading zeroes', () => {
  expect(moveZeroes([0, 0, 1])).toEqual([1, 0, 0])
})

test('leaves a zero-free array unchanged', () => {
  expect(moveZeroes([1, 2, 3])).toEqual([1, 2, 3])
})

test('handles an all-zero array', () => {
  expect(moveZeroes([0, 0, 0])).toEqual([0, 0, 0])
}, { visible: false })
