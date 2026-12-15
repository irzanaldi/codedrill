test('accepts a balanced mix', () => {
  expect(isValid('()[]{}')).toBe(true)
})

test('rejects a wrong closer', () => {
  expect(isValid('(]')).toBe(false)
})

test('rejects crossed brackets', () => {
  expect(isValid('([)]')).toBe(false)
})

test('accepts nested brackets', () => {
  expect(isValid('{[]}')).toBe(true)
})

test('an empty string is valid; an unclosed one is not', () => {
  expect(isValid('')).toBe(true)
  expect(isValid('(')).toBe(false)
}, { visible: false })
