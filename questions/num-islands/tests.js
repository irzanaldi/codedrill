test('counts two separate islands', () => {
  expect(
    numIslands([
      ['1', '1', '0'],
      ['1', '0', '0'],
      ['0', '0', '1'],
    ]),
  ).toBe(2)
})

test('counts a single connected island', () => {
  expect(
    numIslands([
      ['1', '1', '1'],
      ['0', '1', '0'],
      ['1', '1', '1'],
    ]),
  ).toBe(1)
})

test('all water has no islands', () => {
  expect(
    numIslands([
      ['0', '0'],
      ['0', '0'],
    ]),
  ).toBe(0)
})

test('a single land cell is one island', () => {
  expect(numIslands([['1']])).toBe(1)
}, { visible: false })
