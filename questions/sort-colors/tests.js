test('sorts a mixed array', () => {
  expect(sortColors([2, 0, 2, 1, 1, 0])).toEqual([0, 0, 1, 1, 2, 2])
})

test('sorts one of each', () => {
  expect(sortColors([2, 0, 1])).toEqual([0, 1, 2])
})

test('a single element is unchanged', () => {
  expect(sortColors([0])).toEqual([0])
})

test('sorts a two-element array', () => {
  expect(sortColors([1, 0])).toEqual([0, 1])
}, { visible: false })
