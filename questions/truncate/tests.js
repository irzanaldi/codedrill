test('truncates a long string', () => {
  expect(truncate('hello world', 5)).toBe('hello...')
})

test('leaves a short string unchanged', () => {
  expect(truncate('hi', 5)).toBe('hi')
})

test('does not truncate at exactly the limit', () => {
  expect(truncate('exact', 5)).toBe('exact')
})

test('truncates to a short limit', () => {
  expect(truncate('abcdef', 3)).toBe('abc...')
}, { visible: false })
