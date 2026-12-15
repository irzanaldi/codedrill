test('detects a simple palindrome', () => {
  expect(isPalindrome('racecar')).toBe(true)
})

test('rejects a non-palindrome', () => {
  expect(isPalindrome('hello')).toBe(false)
})

test('ignores case, spaces and punctuation', () => {
  expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true)
})

test('an empty string is a palindrome', () => {
  expect(isPalindrome('')).toBe(true)
}, { visible: false })
