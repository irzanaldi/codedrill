test('sums several digits', () => {
  expect(sumDigits(1234)).toBe(10)
})

test('zero sums to zero', () => {
  expect(sumDigits(0)).toBe(0)
})

test('a single digit is itself', () => {
  expect(sumDigits(9)).toBe(9)
})

test('sums repeated digits', () => {
  expect(sumDigits(99999)).toBe(45)
}, { visible: false })
