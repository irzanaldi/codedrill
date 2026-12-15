test('reverses a positive integer', () => {
  expect(reverseInt(123)).toBe(321)
})

test('preserves a negative sign', () => {
  expect(reverseInt(-123)).toBe(-321)
})

test('drops trailing zeros', () => {
  expect(reverseInt(120)).toBe(21)
})

test('reverses zero to zero', () => {
  expect(reverseInt(0)).toBe(0)
}, { visible: false })
