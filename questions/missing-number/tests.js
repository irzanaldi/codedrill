test('finds a missing middle number', () => {
  expect(missingNumber([3, 0, 1])).toBe(2)
})

test('finds a missing end number', () => {
  expect(missingNumber([0, 1])).toBe(2)
})

test('finds the missing number in a tiny array', () => {
  expect(missingNumber([0])).toBe(1)
})

test('handles a larger shuffled array', () => {
  expect(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])).toBe(8)
}, { visible: false })
