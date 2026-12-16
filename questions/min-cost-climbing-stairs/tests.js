test('skips the costly first stair', () => {
  expect(minCostClimbingStairs([10, 15, 20])).toBe(15)
})

test('finds the cheapest weaving path', () => {
  expect(minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1])).toBe(6)
})

test('free stairs cost nothing', () => {
  expect(minCostClimbingStairs([0, 0])).toBe(0)
})

test('picks the cheaper of two starts', () => {
  expect(minCostClimbingStairs([1, 2])).toBe(1)
}, { visible: false })
