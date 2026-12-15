test('takes the first two', () => {
  expect(take([1, 2, 3], 2)).toEqual([1, 2])
})

test('takes none', () => {
  expect(take([1, 2, 3], 0)).toEqual([])
})

test('caps at the array length', () => {
  expect(take([1, 2], 5)).toEqual([1, 2])
})

test('returns a copy, not the original', () => {
  const input = [1, 2, 3]
  const result = take(input, 3)
  result.push(4)
  expect(input).toEqual([1, 2, 3])
}, { visible: false })
