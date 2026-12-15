test('segments a simple string', () => {
  expect(wordBreak('leetcode', ['leet', 'code'])).toBe(true)
})

test('reuses dictionary words', () => {
  expect(wordBreak('applepenapple', ['apple', 'pen'])).toBe(true)
})

test('rejects when a leftover piece is not a word', () => {
  expect(wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])).toBe(false)
})

test('handles a single-character word', () => {
  expect(wordBreak('a', ['a'])).toBe(true)
}, { visible: false })
