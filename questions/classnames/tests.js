test('joins string arguments', () => {
  expect(classNames('a', 'b')).toBe('a b')
})

test('skips falsy values', () => {
  expect(classNames('a', false, null, undefined, 0, '', 'b')).toBe('a b')
})

test('includes object keys with truthy values', () => {
  expect(classNames('a', { active: true, off: false })).toBe('a active')
})

test('processes nested arrays recursively', () => {
  expect(classNames(['a', ['b', { c: true, d: false }]])).toBe('a b c')
}, { visible: false })
