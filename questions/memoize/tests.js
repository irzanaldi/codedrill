test('returns the correct result', () => {
  const m = memoize((a, b) => a + b)
  expect(m(2, 3)).toBe(5)
})

test('caches by arguments and does not recompute', () => {
  let calls = 0
  const m = memoize((x) => { calls++; return x * 2 })
  m(2); m(2); m(2)
  expect(calls).toBe(1)
  expect(m(2)).toBe(4)
})

test('distinguishes different arguments', () => {
  let calls = 0
  const m = memoize((x) => { calls++; return x * 2 })
  m(2); m(3); m(2)
  expect(calls).toBe(2)
}, { visible: false })
