test('applies functions left to right', () => {
  const f = pipe((x) => x + 1, (x) => x * 2)
  expect(f(5)).toBe(12)
})

test('no functions is identity', () => {
  expect(pipe()(7)).toBe(7)
})

test('chains string transforms in order', () => {
  const f = pipe((s) => s + 'a', (s) => s + 'b')
  expect(f('')).toBe('ab')
}, { visible: false })
