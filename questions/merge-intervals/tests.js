test('merges overlapping intervals', () => {
  expect(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])).toEqual([[1, 6], [8, 10], [15, 18]])
})

test('merges touching intervals', () => {
  expect(mergeIntervals([[1, 4], [4, 5]])).toEqual([[1, 5]])
})

test('absorbs a fully-contained interval', () => {
  expect(mergeIntervals([[1, 4], [2, 3]])).toEqual([[1, 4]])
})

test('sorts unordered input before merging', () => {
  expect(mergeIntervals([[1, 4], [0, 4]])).toEqual([[0, 4]])
}, { visible: false })
