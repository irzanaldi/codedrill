test('finds the largest island', () => {
  expect(
    maxAreaOfIsland([
      [1, 1, 0],
      [1, 0, 0],
      [0, 0, 1],
    ]),
  ).toBe(3)
})

test('no land means zero', () => {
  expect(
    maxAreaOfIsland([
      [0, 0],
      [0, 0],
    ]),
  ).toBe(0)
})

test('a full grid is one island', () => {
  expect(
    maxAreaOfIsland([
      [1, 1],
      [1, 1],
    ]),
  ).toBe(4)
})

test('isolated cells each have area 1', () => {
  expect(maxAreaOfIsland([[1, 0, 1, 0, 1]])).toBe(1)
}, { visible: false })
