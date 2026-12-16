test('increments the last digit', () => {
  expect(plusOne([1, 2, 3])).toEqual([1, 2, 4])
})

test('carries over a trailing nine', () => {
  expect(plusOne([1, 2, 9])).toEqual([1, 3, 0])
})

test('grows the array when all nines carry', () => {
  expect(plusOne([9, 9])).toEqual([1, 0, 0])
})

test('handles a single zero', () => {
  expect(plusOne([0])).toEqual([1])
}, { visible: false })
