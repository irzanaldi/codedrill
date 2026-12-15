test('converts additive numerals', () => {
  expect(romanToInt('III')).toBe(3)
})

test('handles subtractive pairs', () => {
  expect(romanToInt('IV')).toBe(4)
  expect(romanToInt('IX')).toBe(9)
})

test('converts a longer numeral', () => {
  expect(romanToInt('LVIII')).toBe(58)
})

test('converts a numeral with multiple subtractions', () => {
  expect(romanToInt('MCMXCIV')).toBe(1994)
}, { visible: false })
