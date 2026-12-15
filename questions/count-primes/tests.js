test('counts primes below 10', () => {
  expect(countPrimes(10)).toBe(4)
})

test('counts none below 0', () => {
  expect(countPrimes(0)).toBe(0)
})

test('is exclusive of n itself', () => {
  expect(countPrimes(2)).toBe(0)
})

test('counts primes below 20', () => {
  expect(countPrimes(20)).toBe(8)
}, { visible: false })
