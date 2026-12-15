test('combines disjoint keys', () => {
  expect(merge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 })
})

test('b overrides a on conflict', () => {
  expect(merge({ a: 1 }, { a: 2 })).toEqual({ a: 2 })
})

test('merges nested objects recursively', () => {
  expect(merge({ a: { x: 1 } }, { a: { y: 2 } })).toEqual({ a: { x: 1, y: 2 } })
})

test('does not mutate the inputs', () => {
  const a = { a: { x: 1 } }
  merge(a, { a: { y: 2 } })
  expect(a).toEqual({ a: { x: 1 } })
}, { visible: false })
