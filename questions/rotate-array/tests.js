test('rotates right by k', () => {
  expect(rotate([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3])
})

test('a zero rotation is unchanged', () => {
  expect(rotate([1, 2, 3], 0)).toEqual([1, 2, 3])
})

test('wraps when k exceeds the length', () => {
  expect(rotate([1, 2, 3], 4)).toEqual([3, 1, 2])
})

test('negative k rotates left', () => {
  expect(rotate([1, 2, 3, 4], -1)).toEqual([2, 3, 4, 1])
}, { visible: false })
