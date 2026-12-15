test('keeps only the requested keys', () => {
  expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 })
})

test('ignores keys that are not present', () => {
  expect(pick({ a: 1 }, ['x'])).toEqual({})
})

test('empty key list yields an empty object', () => {
  expect(pick({ a: 1, b: 2 }, [])).toEqual({})
}, { visible: false })
