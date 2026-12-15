test('decodes two groups', () => {
  expect(decodeString('3[a]2[bc]')).toBe('aaabcbc')
})

test('decodes nested brackets', () => {
  expect(decodeString('3[a2[c]]')).toBe('accaccacc')
})

test('decodes with a trailing suffix', () => {
  expect(decodeString('2[abc]3[cd]ef')).toBe('abcabccdcdcdef')
})

test('leaves an unencoded string unchanged', () => {
  expect(decodeString('abc')).toBe('abc')
}, { visible: false })
