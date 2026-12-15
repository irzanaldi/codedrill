test('computes a positive power', () => {
  expect(myPow(2, 10)).toBe(1024)
})

test('anything to the 0 is 1', () => {
  expect(myPow(2, 0)).toBe(1)
})

test('handles a negative exponent', () => {
  expect(myPow(2, -2)).toBe(0.25)
})

test('computes an odd power', () => {
  expect(myPow(3, 3)).toBe(27)
}, { visible: false })
