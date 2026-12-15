test('swaps keys and values', () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: 'a', 2: 'b' })
})

test('works with string values', () => {
  expect(invert({ x: 'y' })).toEqual({ y: 'x' })
})

test('an empty object inverts to empty', () => {
  expect(invert({})).toEqual({})
})

test('a shared value keeps the last key', () => {
  expect(invert({ a: 1, b: 1 })).toEqual({ 1: 'b' })
}, { visible: false })
