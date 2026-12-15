test('removes shared values', () => {
  expect(difference([1, 2, 3], [2])).toEqual([1, 3])
})

test('returns everything when b is empty', () => {
  expect(difference([1, 2, 3], [])).toEqual([1, 2, 3])
})

test('returns empty when all are shared', () => {
  expect(difference([1, 2], [1, 2])).toEqual([])
})

test('removes every matching duplicate', () => {
  expect(difference([1, 2, 2, 3], [2])).toEqual([1, 3])
}, { visible: false })
