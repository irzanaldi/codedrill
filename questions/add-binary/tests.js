test('adds with a carry out', () => {
  expect(addBinary('11', '1')).toBe('100')
})

test('adds two multi-bit numbers', () => {
  expect(addBinary('1010', '1011')).toBe('10101')
})

test('adds zeros', () => {
  expect(addBinary('0', '0')).toBe('0')
})

test('handles unequal lengths', () => {
  expect(addBinary('1', '111')).toBe('1000')
}, { visible: false })
