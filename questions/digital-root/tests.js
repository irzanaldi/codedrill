test('reduces 38 to 2', () => {
  expect(addDigits(38)).toBe(2)
})

test('zero stays zero', () => {
  expect(addDigits(0)).toBe(0)
})

test('a single digit stays itself', () => {
  expect(addDigits(9)).toBe(9)
})

test('reduces a five-digit number', () => {
  expect(addDigits(12345)).toBe(6)
}, { visible: false })
