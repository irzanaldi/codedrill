test('applies functions right to left', () => {
  const f = compose((x) => x + 1, (x) => x * 2)
  expect(f(5)).toBe(11)
})

test('no functions is identity', () => {
  expect(compose()(42)).toBe(42)
})

test('chains three functions', () => {
  const f = compose((s) => s + 'c', (s) => s + 'b', (s) => s + 'a')
  expect(f('')).toBe('abc')
})

test('a single function behaves normally', () => {
  expect(compose((x) => x * 3)(4)).toBe(12)
}, { visible: false })
