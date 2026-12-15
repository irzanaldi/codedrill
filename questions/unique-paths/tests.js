test('counts paths in a 3x7 grid', () => {
  expect(uniquePaths(3, 7)).toBe(28)
})

test('counts paths in a 3x2 grid', () => {
  expect(uniquePaths(3, 2)).toBe(3)
})

test('a 1x1 grid has one path', () => {
  expect(uniquePaths(1, 1)).toBe(1)
})

test('counts paths in a 3x3 grid', () => {
  expect(uniquePaths(3, 3)).toBe(6)
}, { visible: false })
