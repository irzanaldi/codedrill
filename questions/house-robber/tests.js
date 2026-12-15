test('robs alternating houses', () => {
  expect(rob([1, 2, 3, 1])).toBe(4)
})

test('picks the best non-adjacent set', () => {
  expect(rob([2, 7, 9, 3, 1])).toBe(12)
})

test('an empty street yields nothing', () => {
  expect(rob([])).toBe(0)
})

test('a single house is robbed', () => {
  expect(rob([5])).toBe(5)
}, { visible: false })
