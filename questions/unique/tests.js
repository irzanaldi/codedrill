test('removes duplicate numbers in order', () => {
  expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3])
})

test('works with strings', () => {
  expect(unique(['a', 'b', 'a'])).toEqual(['a', 'b'])
})

test('empty array stays empty', () => {
  expect(unique([])).toEqual([])
})

test('collapses an all-same array to one element', () => {
  expect(unique([7, 7, 7])).toEqual([7])
}, { visible: false })
