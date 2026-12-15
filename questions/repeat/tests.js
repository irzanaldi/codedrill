test('repeats three times', () => {
  expect(repeat('ab', 3)).toBe('ababab')
})

test('zero repeats is empty', () => {
  expect(repeat('x', 0)).toBe('')
})

test('one repeat is the string itself', () => {
  expect(repeat('hi', 1)).toBe('hi')
})

test('repeats twice', () => {
  expect(repeat('ab', 2)).toBe('abab')
}, { visible: false })
