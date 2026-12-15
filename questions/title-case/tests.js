test('capitalizes each word', () => {
  expect(titleCase('hello world')).toBe('Hello World')
})

test('lowercases the rest of each word', () => {
  expect(titleCase('the QUICK brown fox')).toBe('The Quick Brown Fox')
})

test('empty string stays empty', () => {
  expect(titleCase('')).toBe('')
})

test('handles a single word', () => {
  expect(titleCase('jAVAScript')).toBe('Javascript')
}, { visible: false })
