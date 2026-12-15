test('fib(0) is 0', () => {
  expect(fib(0)).toBe(0)
})

test('fib(1) is 1', () => {
  expect(fib(1)).toBe(1)
})

test('fib(7) is 13', () => {
  expect(fib(7)).toBe(13)
})

test('fib(10) is 55', () => {
  expect(fib(10)).toBe(55)
}, { visible: false })
