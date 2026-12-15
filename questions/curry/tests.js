const sum = (a, b, c) => a + b + c

test('calls through when all args are supplied at once', () => {
  expect(curry(sum)(1, 2, 3)).toBe(6)
})

test('supports one argument at a time', () => {
  expect(curry(sum)(1)(2)(3)).toBe(6)
})

test('supports mixed grouping', () => {
  expect(curry(sum)(1, 2)(3)).toBe(6)
  expect(curry(sum)(1)(2, 3)).toBe(6)
})

test('curries a two-argument function', () => {
  const mul = (a, b) => a * b
  expect(curry(mul)(4)(5)).toBe(20)
}, { visible: false })
