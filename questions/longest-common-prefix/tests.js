test('finds a shared prefix', () => {
  expect(longestCommonPrefix(['flower', 'flow', 'flight'])).toBe('fl')
})

test('returns empty when nothing is shared', () => {
  expect(longestCommonPrefix(['dog', 'racecar', 'car'])).toBe('')
})

test('a single string is its own prefix', () => {
  expect(longestCommonPrefix(['alone'])).toBe('alone')
})

test('handles an empty array', () => {
  expect(longestCommonPrefix([])).toBe('')
}, { visible: false })
