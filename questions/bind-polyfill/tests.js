test('binds the this context', () => {
  function getX() { return this.x }
  expect(myBind(getX, { x: 10 })()).toBe(10)
})

test('prepends bound arguments', () => {
  function add(a, b, c) { return a + b + c }
  expect(myBind(add, null, 1, 2)(3)).toBe(6)
})

test('works with all arguments bound up front', () => {
  function add(a, b, c) { return a + b + c }
  expect(myBind(add, null, 1, 2, 3)()).toBe(6)
}, { visible: false })
