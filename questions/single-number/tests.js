test('finds the lone number', () => {
  expect(singleNumber([2, 2, 1])).toBe(1)
})

test('works when the single number is first', () => {
  expect(singleNumber([4, 1, 2, 1, 2])).toBe(4)
})

test('handles a single element', () => {
  expect(singleNumber([7])).toBe(7)
})

test('handles the single number at the end', () => {
  expect(singleNumber([1, 1, 3, 3, 5])).toBe(5)
}, { visible: false })
