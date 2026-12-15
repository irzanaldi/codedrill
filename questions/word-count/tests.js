test('counts simple words', () => {
  expect(countWords('hello world')).toBe(2)
})

test('ignores a leading space', () => {
  expect(countWords(' hello world')).toBe(2)
})

test('collapses multiple spaces', () => {
  expect(countWords('a    b   c')).toBe(3)
})

test('empty string has no words', () => {
  expect(countWords('')).toBe(0)
})

test('whitespace-only string has no words', () => {
  expect(countWords('    ')).toBe(0)
}, { visible: false })

test('ignores trailing whitespace and handles tabs/newlines', () => {
  expect(countWords('one\ttwo\nthree ')).toBe(3)
}, { visible: false })
