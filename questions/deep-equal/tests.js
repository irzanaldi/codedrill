test('compares primitives', () => {
  expect(deepEqual(1, 1)).toBe(true)
  expect(deepEqual(1, 2)).toBe(false)
  expect(deepEqual('a', 'a')).toBe(true)
})

test('compares nested objects', () => {
  expect(deepEqual({ a: { b: 1 } }, { a: { b: 1 } })).toBe(true)
})

test('detects differing values and extra keys', () => {
  expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false)
  expect(deepEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false)
})

test('compares nested arrays', () => {
  expect(deepEqual([1, [2, 3]], [1, [2, 3]])).toBe(true)
  expect(deepEqual([1, 2], [1, 2, 3])).toBe(false)
}, { visible: false })
