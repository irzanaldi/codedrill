test('returns values present in both', () => {
  expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3])
})

test('returns empty when there is no overlap', () => {
  expect(intersection([1, 2], [3, 4])).toEqual([])
})

test('de-duplicates the result', () => {
  expect(intersection([1, 1, 2], [1, 2, 2])).toEqual([1, 2])
})

test('preserves the order of the first array', () => {
  expect(intersection([4, 3, 2, 1], [1, 2])).toEqual([2, 1])
}, { visible: false })
