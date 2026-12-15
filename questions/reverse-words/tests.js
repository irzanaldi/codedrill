test('reverses two words', () => {
  expect(reverseWords('hello world')).toBe('world hello')
})

test('reverses several words', () => {
  expect(reverseWords('the quick brown fox')).toBe('fox brown quick the')
})

test('collapses extra whitespace', () => {
  expect(reverseWords('  padded  spaces ')).toBe('spaces padded')
})

test('a single word is unchanged', () => {
  expect(reverseWords('solo')).toBe('solo')
}, { visible: false })
