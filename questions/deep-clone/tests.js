test('returns primitives as-is', () => {
  expect(deepClone(42)).toBe(42)
  expect(deepClone('x')).toBe('x')
  expect(deepClone(null)).toBe(null)
})

test('deep-copies nested objects and arrays', () => {
  const src = { a: 1, b: { c: [2, 3] } }
  expect(deepClone(src)).toEqual(src)
})

test('clone is independent of the source', () => {
  const src = { a: { b: 1 }, list: [1, 2] }
  const copy = deepClone(src)
  copy.a.b = 99
  copy.list.push(3)
  expect(src.a.b).toBe(1)
  expect(src.list).toEqual([1, 2])
}, { visible: false })
