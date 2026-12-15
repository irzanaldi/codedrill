test('presets a single argument', () => {
  const add = (a, b, c) => a + b + c
  expect(partial(add, 1)(2, 3)).toBe(6)
})

test('presets multiple arguments', () => {
  const add = (a, b, c) => a + b + c
  expect(partial(add, 1, 2)(3)).toBe(6)
})

test('works with no preset arguments', () => {
  const add = (a, b, c) => a + b + c
  expect(partial(add)(1, 2, 3)).toBe(6)
}, { visible: false })
