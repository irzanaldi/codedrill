test('converts small additive numbers', () => {
  expect(intToRoman(3)).toBe('III')
})

test('uses subtractive forms', () => {
  expect(intToRoman(4)).toBe('IV')
  expect(intToRoman(9)).toBe('IX')
})

test('converts a longer number', () => {
  expect(intToRoman(58)).toBe('LVIII')
})

test('converts a number with several subtractions', () => {
  expect(intToRoman(1994)).toBe('MCMXCIV')
}, { visible: false })
