test('stores and retrieves values', () => {
  const c = createLRU(2)
  c.put('a', 1)
  c.put('b', 2)
  expect(c.get('a')).toBe(1)
  expect(c.get('b')).toBe(2)
})

test('returns -1 for missing keys', () => {
  const c = createLRU(2)
  expect(c.get('nope')).toBe(-1)
})

test('evicts the least recently used key', () => {
  const c = createLRU(2)
  c.put('a', 1)
  c.put('b', 2)
  c.put('c', 3)
  expect(c.get('a')).toBe(-1)
  expect(c.get('b')).toBe(2)
  expect(c.get('c')).toBe(3)
})

test('get refreshes recency', () => {
  const c = createLRU(2)
  c.put('a', 1)
  c.put('b', 2)
  c.get('a')
  c.put('c', 3)
  expect(c.get('b')).toBe(-1)
  expect(c.get('a')).toBe(1)
}, { visible: false })
