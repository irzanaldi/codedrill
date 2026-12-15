test('traps water across a bumpy map', () => {
  expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6)
})

test('traps water in a deep basin', () => {
  expect(trap([4, 2, 0, 3, 2, 5])).toBe(9)
})

test('an empty map traps nothing', () => {
  expect(trap([])).toBe(0)
})

test('traps a simple single pocket', () => {
  expect(trap([2, 0, 2])).toBe(2)
}, { visible: false })
