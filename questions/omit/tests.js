test('removes the given keys', () => {
  expect(omit({ a: 1, b: 2, c: 3 }, ['b'])).toEqual({ a: 1, c: 3 })
})

test('can remove every key', () => {
  expect(omit({ a: 1 }, ['a'])).toEqual({})
})

test('empty key list keeps everything', () => {
  expect(omit({ a: 1, b: 2 }, [])).toEqual({ a: 1, b: 2 })
}, { visible: false })
