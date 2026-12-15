test('compresses repeated runs', () => {
  expect(compress('aaabbc')).toBe('a3b2c1')
})

test('emits a count of 1 for single characters', () => {
  expect(compress('abc')).toBe('a1b1c1')
})

test('empty string compresses to empty', () => {
  expect(compress('')).toBe('')
})

test('handles runs that repeat a character later', () => {
  expect(compress('aabcccccaaa')).toBe('a2b1c5a3')
}, { visible: false })
