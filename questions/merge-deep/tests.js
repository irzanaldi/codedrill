test('merges nested objects', () => {
  expect(mergeDeep({ a: 1, b: { x: 1 } }, { b: { y: 2 }, c: 3 })).toEqual({
    a: 1,
    b: { x: 1, y: 2 },
    c: 3,
  })
})

test('b wins on scalar conflicts', () => {
  expect(mergeDeep({ a: 1 }, { a: 2 })).toEqual({ a: 2 })
})

test('merges a one-level-deeper conflict', () => {
  expect(mergeDeep({ a: { b: 1 } }, { a: { b: 2 } })).toEqual({ a: { b: 2 } })
})

test('merges deeply nested branches', () => {
  expect(mergeDeep({ x: { y: { z: 1 } } }, { x: { y: { w: 2 } } })).toEqual({
    x: { y: { z: 1, w: 2 } },
  })
}, { visible: false })
