test('returns indices of the two numbers', () => {
  expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1])
})

test('works with a pair later in the array', () => {
  expect(twoSum([3, 2, 4], 6)).toEqual([1, 2])
})

test('returns empty when no pair sums to target', () => {
  expect(twoSum([1, 2, 3], 100)).toEqual([])
})

test('handles negative numbers', () => {
  expect(twoSum([-3, 4, 1, 90], 1)).toEqual([0, 1])
}, { visible: false })
