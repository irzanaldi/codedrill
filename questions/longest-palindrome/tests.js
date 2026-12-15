test('finds an odd-length palindrome', () => {
  expect(longestPalindrome('babad')).toBe('bab')
})

test('finds an even-length palindrome', () => {
  expect(longestPalindrome('cbbd')).toBe('bb')
})

test('a single character is its own palindrome', () => {
  expect(longestPalindrome('a')).toBe('a')
})

test('an empty string returns empty', () => {
  expect(longestPalindrome('')).toBe('')
}, { visible: false })
