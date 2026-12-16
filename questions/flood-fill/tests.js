test('fills the connected region', () => {
  expect(floodFill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2)).toEqual([
    [2, 2, 2],
    [2, 2, 0],
    [2, 0, 1],
  ])
})

test('returns unchanged when color already matches', () => {
  expect(floodFill([[0, 0, 0], [0, 0, 0]], 0, 0, 0)).toEqual([
    [0, 0, 0],
    [0, 0, 0],
  ])
})

test('fills only the matching connected pixels', () => {
  expect(floodFill([[0, 0, 0], [0, 1, 1]], 1, 1, 2)).toEqual([
    [0, 0, 0],
    [0, 2, 2],
  ])
})

test('fills a single-pixel image', () => {
  expect(floodFill([[1]], 0, 0, 5)).toEqual([[5]])
}, { visible: false })
