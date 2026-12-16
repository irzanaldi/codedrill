test('19 is happy', () => {
  expect(isHappy(19)).toBe(true)
})

test('2 is not happy', () => {
  expect(isHappy(2)).toBe(false)
})

test('1 is happy', () => {
  expect(isHappy(1)).toBe(true)
})

test('7 is happy', () => {
  expect(isHappy(7)).toBe(true)
}, { visible: false })
