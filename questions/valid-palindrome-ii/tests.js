test('an existing palindrome passes', () => {
  expect(validPalindrome('aba')).toBe(true)
})

test('one deletion fixes it', () => {
  expect(validPalindrome('abca')).toBe(true)
})

test('two edits needed fails', () => {
  expect(validPalindrome('abc')).toBe(false)
})

test('deleting a leading odd char works', () => {
  expect(validPalindrome('deeee')).toBe(true)
}, { visible: false })
