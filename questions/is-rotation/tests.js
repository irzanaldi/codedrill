test('detects a valid rotation', () => {
  expect(isRotation('abcde', 'cdeab')).toBe(true)
})

test('rejects a reordering that is not a rotation', () => {
  expect(isRotation('abc', 'acb')).toBe(false)
})

test('an identical string is a rotation of itself', () => {
  expect(isRotation('abc', 'abc')).toBe(true)
})

test('rejects differing lengths', () => {
  expect(isRotation('abc', 'abcd')).toBe(false)
})

test('handles the waterbottle case', () => {
  expect(isRotation('waterbottle', 'erbottlewat')).toBe(true)
}, { visible: false })
