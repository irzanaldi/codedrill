test('passes only the first argument', () => {
  const fn = (a, b) => [a, b]
  expect(unary(fn)(1, 2)).toEqual([1, undefined])
})

test('fixes parseInt as a map callback', () => {
  expect(['1', '2', '3'].map(unary(parseInt))).toEqual([1, 2, 3])
})

test('leaves a single-argument call unchanged', () => {
  expect(unary((x) => x * 2)(5)).toBe(10)
})

test('fixes a tricky parseInt case', () => {
  expect(['10', '10', '10'].map(unary(parseInt))).toEqual([10, 10, 10])
}, { visible: false })
