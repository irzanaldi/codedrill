test('builds the note when letters suffice', () => {
  expect(canConstruct('aa', 'aab')).toBe(true)
})

test('fails when a letter is short', () => {
  expect(canConstruct('aa', 'ab')).toBe(false)
})

test('an empty note is always constructible', () => {
  expect(canConstruct('', 'abc')).toBe(true)
})

test('fails on a missing letter', () => {
  expect(canConstruct('abc', 'ab')).toBe(false)
}, { visible: false })
