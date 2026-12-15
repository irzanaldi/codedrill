test('lowercases and hyphenates words', () => {
  expect(slugify('Hello World')).toBe('hello-world')
})

test('trims surrounding whitespace', () => {
  expect(slugify('  Trim  Me  ')).toBe('trim-me')
})

test('collapses punctuation into single hyphens', () => {
  expect(slugify('Foo & Bar!!')).toBe('foo-bar')
})

test('leaves an existing slug intact', () => {
  expect(slugify('already-a-slug')).toBe('already-a-slug')
}, { visible: false })
