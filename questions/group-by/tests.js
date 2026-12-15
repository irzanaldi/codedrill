test('groups by a key function', () => {
  expect(groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'))).toEqual({
    odd: [1, 3],
    even: [2, 4],
  })
})

test('groups by string length', () => {
  expect(groupBy(['a', 'bb', 'cc', 'd'], (s) => s.length)).toEqual({
    1: ['a', 'd'],
    2: ['bb', 'cc'],
  })
})

test('an empty array yields an empty object', () => {
  expect(groupBy([], (x) => x)).toEqual({})
}, { visible: false })
