test('calls the function only once', () => {
  let runs = 0
  const f = once(() => { runs++; return 42 })
  f(); f(); f()
  expect(runs).toBe(1)
})

test('returns the first result on every call', () => {
  const f = once(() => 42)
  expect(f()).toBe(42)
  expect(f()).toBe(42)
})

test('ignores arguments after the first call', () => {
  const f = once((x) => x)
  expect(f(1)).toBe(1)
  expect(f(2)).toBe(1)
}, { visible: false })
