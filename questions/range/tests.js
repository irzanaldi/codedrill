test('builds a default-step range', () => {
  expect(range(0, 5)).toEqual([0, 1, 2, 3, 4])
})

test('respects a custom step', () => {
  expect(range(1, 10, 2)).toEqual([1, 3, 5, 7, 9])
})

test('returns empty when start is not before end', () => {
  expect(range(5, 5)).toEqual([])
})

test('steps by larger increments', () => {
  expect(range(0, 6, 2)).toEqual([0, 2, 4])
}, { visible: false })
