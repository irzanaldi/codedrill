test('two steps has two ways', () => {
  expect(climbStairs(2)).toBe(2)
})

test('three steps has three ways', () => {
  expect(climbStairs(3)).toBe(3)
})

test('one step has one way', () => {
  expect(climbStairs(1)).toBe(1)
})

test('five steps has eight ways', () => {
  expect(climbStairs(5)).toBe(8)
}, { visible: false })
