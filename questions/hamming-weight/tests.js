test('counts the bits in 11', () => {
  expect(hammingWeight(11)).toBe(3)
})

test('counts a single high bit', () => {
  expect(hammingWeight(128)).toBe(1)
})

test('zero has no set bits', () => {
  expect(hammingWeight(0)).toBe(0)
})

test('counts a full byte', () => {
  expect(hammingWeight(255)).toBe(8)
}, { visible: false })
