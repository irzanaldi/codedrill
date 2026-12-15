test('leaves an in-range value unchanged', () => {
  expect(clamp(5, 0, 10)).toBe(5)
})

test('clamps up to the minimum', () => {
  expect(clamp(-3, 0, 10)).toBe(0)
})

test('clamps down to the maximum', () => {
  expect(clamp(15, 0, 10)).toBe(10)
})

test('keeps boundary values', () => {
  expect(clamp(0, 0, 10)).toBe(0)
  expect(clamp(10, 0, 10)).toBe(10)
}, { visible: false })
