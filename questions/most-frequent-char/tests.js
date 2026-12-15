test('finds a clear winner', () => {
  expect(mostFrequentChar('aabbbc')).toBe('b')
})

test('breaks ties by first appearance', () => {
  expect(mostFrequentChar('abcabc')).toBe('a')
})

test('handles a single character', () => {
  expect(mostFrequentChar('x')).toBe('x')
})

test('handles a longer word', () => {
  expect(mostFrequentChar('mississippi')).toBe('i')
}, { visible: false })
