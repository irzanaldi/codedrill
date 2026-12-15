test('recognizes a power of two', () => {
  expect(isPowerOfTwo(16)).toBe(true)
})

test('one is a power of two', () => {
  expect(isPowerOfTwo(1)).toBe(true)
})

test('zero is not', () => {
  expect(isPowerOfTwo(0)).toBe(false)
})

test('a non-power is rejected', () => {
  expect(isPowerOfTwo(6)).toBe(false)
})

test('recognizes a large power of two', () => {
  expect(isPowerOfTwo(1024)).toBe(true)
}, { visible: false })
