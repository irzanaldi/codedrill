test('maps consistently when a letter repeats', () => {
  expect(isIsomorphic('egg', 'add')).toBe(true)
})

test('rejects one letter mapping to two', () => {
  expect(isIsomorphic('foo', 'bar')).toBe(false)
})

test('handles a longer bijective mapping', () => {
  expect(isIsomorphic('paper', 'title')).toBe(true)
})

test('rejects two letters collapsing onto one', () => {
  expect(isIsomorphic('badc', 'baba')).toBe(false)
}, { visible: false })
