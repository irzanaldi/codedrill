test('spirals a 3x3 matrix', () => {
  expect(
    spiralOrder([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ]),
  ).toEqual([1, 2, 3, 6, 9, 8, 7, 4, 5])
})

test('spirals a wide 3x4 matrix', () => {
  expect(
    spiralOrder([
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
    ]),
  ).toEqual([1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7])
})

test('spirals a 2x2 matrix', () => {
  expect(
    spiralOrder([
      [1, 2],
      [3, 4],
    ]),
  ).toEqual([1, 2, 4, 3])
})

test('handles a single cell', () => {
  expect(spiralOrder([[1]])).toEqual([1])
}, { visible: false })
