test('2 is prime', () => {
  expect(isPrime(2)).toBe(true)
})

test('17 is prime', () => {
  expect(isPrime(17)).toBe(true)
})

test('composite numbers are not prime', () => {
  expect(isPrime(15)).toBe(false)
})

test('numbers below 2 are not prime', () => {
  expect(isPrime(1)).toBe(false)
  expect(isPrime(0)).toBe(false)
  expect(isPrime(-5)).toBe(false)
}, { visible: false })
