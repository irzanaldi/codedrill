test('computes distance for horse -> ros', () => {
  expect(minDistance('horse', 'ros')).toBe(3)
})

test('zero distance for identical strings', () => {
  expect(minDistance('abc', 'abc')).toBe(0)
})

test('distance from empty equals length', () => {
  expect(minDistance('', 'abc')).toBe(3)
})

test('computes distance for intention -> execution', () => {
  expect(minDistance('intention', 'execution')).toBe(5)
}, { visible: false })
