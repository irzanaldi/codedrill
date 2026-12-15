test('flips a true result to false', () => {
  const isEven = (n) => n % 2 === 0
  expect(negate(isEven)(4)).toBe(false)
})

test('flips a false result to true', () => {
  const isEven = (n) => n % 2 === 0
  expect(negate(isEven)(3)).toBe(true)
})

test('works as a filter predicate', () => {
  const isEven = (n) => n % 2 === 0
  expect([1, 2, 3, 4].filter(negate(isEven))).toEqual([1, 3])
}, { visible: false })
