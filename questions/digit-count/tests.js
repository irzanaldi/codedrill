test('counts digits mixed with letters', () => {
  expect(countDigits('abc123')).toBe(3)
})

test('returns 0 when there are no digits', () => {
  expect(countDigits('no digits here')).toBe(0)
})

test('empty string has no digits', () => {
  expect(countDigits('')).toBe(0)
})

test('counts digits scattered through the string', () => {
  expect(countDigits('a1b2c3')).toBe(3)
})

test('ignores dashes in a date', () => {
  expect(countDigits('2026-12-15')).toBe(8)
}, { visible: false })

test('ignores currency punctuation', () => {
  expect(countDigits('price: $1,299.99')).toBe(6)
}, { visible: false })
