test('finds a common divisor', () => {
  expect(gcd(12, 8)).toBe(4)
})

test('returns 1 for coprime numbers', () => {
  expect(gcd(17, 5)).toBe(1)
})

test('handles a multiple', () => {
  expect(gcd(100, 10)).toBe(10)
})

test('gcd with zero is the other number', () => {
  expect(gcd(0, 5)).toBe(5)
}, { visible: false })
