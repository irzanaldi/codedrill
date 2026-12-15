test('counts by a key function', () => {
  expect(countBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'))).toEqual({
    odd: 2,
    even: 2,
  })
})

test('counts by string length', () => {
  expect(countBy(['a', 'bb', 'cc'], (s) => s.length)).toEqual({ 1: 1, 2: 2 })
})

test('an empty array yields an empty object', () => {
  expect(countBy([], (x) => x)).toEqual({})
}, { visible: false })
