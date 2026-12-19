test('chooses 2 from 4', () => {
  expect(combine(4, 2)).toEqual([[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]])
})

test('chooses 1 from 3', () => {
  expect(combine(3, 1)).toEqual([[1], [2], [3]])
})

test('chooses all 3 from 3', () => {
  expect(combine(3, 3)).toEqual([[1, 2, 3]])
})

test('chooses 2 from 3', () => {
  expect(combine(3, 2)).toEqual([[1, 2], [1, 3], [2, 3]])
}, { visible: false })
