test('finds the minimal coin count', () => {
  expect(coinChange([1, 2, 5], 11)).toBe(3)
})

test('returns -1 when impossible', () => {
  expect(coinChange([2], 3)).toBe(-1)
})

test('zero amount needs no coins', () => {
  expect(coinChange([1], 0)).toBe(0)
})

test('handles a case where greedy would fail', () => {
  expect(coinChange([2, 5, 10, 1], 27)).toBe(4)
}, { visible: false })
