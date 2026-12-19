test('two digits with two readings', () => {
  expect(numDecodings('12')).toBe(2)
})

test('three digits with three readings', () => {
  expect(numDecodings('226')).toBe(3)
})

test('a leading zero has no decoding', () => {
  expect(numDecodings('06')).toBe(0)
})

test('handles an internal forced pair', () => {
  expect(numDecodings('11106')).toBe(2)
}, { visible: false })
