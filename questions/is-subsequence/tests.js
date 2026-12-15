test('detects a subsequence', () => {
  expect(isSubsequence('abc', 'ahbgdc')).toBe(true)
})

test('rejects when order breaks', () => {
  expect(isSubsequence('axc', 'ahbgdc')).toBe(false)
})

test('the empty string is always a subsequence', () => {
  expect(isSubsequence('', 'anything')).toBe(true)
})

test('rejects reordered characters', () => {
  expect(isSubsequence('abc', 'acb')).toBe(false)
}, { visible: false })
