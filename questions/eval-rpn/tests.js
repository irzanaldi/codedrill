test('adds then multiplies', () => {
  expect(evalRPN(['2', '1', '+', '3', '*'])).toBe(9)
})

test('truncating division then add', () => {
  expect(evalRPN(['4', '13', '5', '/', '+'])).toBe(6)
})

test('handles a negative operand', () => {
  expect(evalRPN(['3', '-4', '+'])).toBe(-1)
})

test('evaluates a long expression', () => {
  expect(
    evalRPN(['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']),
  ).toBe(22)
}, { visible: false })
