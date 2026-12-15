test('reads a deep value', () => {
  expect(get({ a: { b: { c: 42 } } }, 'a.b.c')).toBe(42)
})

test('returns the default on a missing path', () => {
  expect(get({ a: 1 }, 'a.b.c', 'default')).toBe('default')
})

test('reads a top-level value', () => {
  expect(get({ x: 1 }, 'x')).toBe(1)
})

test('returns undefined with no default when missing', () => {
  expect(get({}, 'a.b')).toBe(undefined)
}, { visible: false })
