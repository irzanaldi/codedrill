test('counts lowercase vowels', () => {
  expect(countVowels('hello')).toBe(2)
})

test('returns 0 when there are none', () => {
  expect(countVowels('xyz')).toBe(0)
})

test('is case-insensitive', () => {
  expect(countVowels('AEIOU')).toBe(5)
})

test('empty string has no vowels', () => {
  expect(countVowels('')).toBe(0)
}, { visible: false })
