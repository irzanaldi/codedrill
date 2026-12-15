test('splits into equal chunks', () => {
  expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]])
})

test('last chunk holds the remainder', () => {
  expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
})

test('size larger than the array yields one chunk', () => {
  expect(chunk([1, 2], 5)).toEqual([[1, 2]])
})

test('empty array yields no chunks and size < 1 yields none', () => {
  expect(chunk([], 3)).toEqual([])
  expect(chunk([1, 2, 3], 0)).toEqual([])
}, { visible: false })
