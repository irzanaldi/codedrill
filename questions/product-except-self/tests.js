test('computes products for four elements', () => {
  expect(productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6])
})

test('works for a pair', () => {
  expect(productExceptSelf([2, 3])).toEqual([3, 2])
})

test('handles a single element', () => {
  expect(productExceptSelf([5])).toEqual([1])
})

test('handles a zero in the input', () => {
  expect(productExceptSelf([1, 2, 0, 4])).toEqual([0, 0, 8, 0])
}, { visible: false })
