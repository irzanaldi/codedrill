test('shifts letters forward', () => {
  expect(caesar('abc', 1)).toBe('bcd')
})

test('wraps around the end of the alphabet', () => {
  expect(caesar('xyz', 3)).toBe('abc')
})

test('preserves case and non-letters', () => {
  expect(caesar('Hello, World!', 13)).toBe('Uryyb, Jbeyq!')
})

test('handles negative shifts', () => {
  expect(caesar('abc', -1)).toBe('zab')
}, { visible: false })
