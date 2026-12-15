test('finds a window of unique characters', () => {
  expect(lengthOfLongestSubstring('abcabcbb')).toBe(3)
})

test('handles all-same characters', () => {
  expect(lengthOfLongestSubstring('bbbbb')).toBe(1)
})

test('handles a shifting window', () => {
  expect(lengthOfLongestSubstring('pwwkew')).toBe(3)
})

test('empty string has length 0; repeats mid-string', () => {
  expect(lengthOfLongestSubstring('')).toBe(0)
  expect(lengthOfLongestSubstring('abba')).toBe(2)
}, { visible: false })
