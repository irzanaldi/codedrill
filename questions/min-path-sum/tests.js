test('finds the cheapest path in a 3x3 grid', () => {
  expect(
    minPathSum([
      [1, 3, 1],
      [1, 5, 1],
      [4, 2, 1],
    ]),
  ).toBe(7)
})

test('handles a 2x3 grid', () => {
  expect(
    minPathSum([
      [1, 2, 3],
      [4, 5, 6],
    ]),
  ).toBe(12)
})

test('a single cell is its own value', () => {
  expect(minPathSum([[5]])).toBe(5)
})

test('handles a 2x2 grid', () => {
  expect(
    minPathSum([
      [1, 2],
      [1, 1],
    ]),
  ).toBe(3)
}, { visible: false })
