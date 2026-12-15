test('buys low and sells high', () => {
  expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5)
})

test('returns 0 when prices only fall', () => {
  expect(maxProfit([7, 6, 4, 3, 1])).toBe(0)
})

test('handles a steadily rising price', () => {
  expect(maxProfit([1, 2, 3, 4, 5])).toBe(4)
})

test('handles an empty list', () => {
  expect(maxProfit([])).toBe(0)
}, { visible: false })
