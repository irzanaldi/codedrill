test('doubles each value', () => {
  expect(mapValues({ a: 1, b: 2 }, (v) => v * 2)).toEqual({ a: 2, b: 4 })
})

test('passes the value to the callback', () => {
  expect(mapValues({ x: 'a' }, (v) => v.toUpperCase())).toEqual({ x: 'A' })
})

test('handles an empty object', () => {
  expect(mapValues({}, (v) => v)).toEqual({})
})

test('exposes the key to the callback', () => {
  expect(mapValues({ a: 1, b: 2 }, (v, k) => k)).toEqual({ a: 'a', b: 'b' })
}, { visible: false })
