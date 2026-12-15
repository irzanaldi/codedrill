test('collects each index', () => {
  expect(times(3, (i) => i)).toEqual([0, 1, 2])
})

test('zero produces an empty array', () => {
  expect(times(0, (i) => i)).toEqual([])
})

test('maps each index through the callback', () => {
  expect(times(3, (i) => i * i)).toEqual([0, 1, 4])
})

test('can ignore the index', () => {
  expect(times(4, () => 'x')).toEqual(['x', 'x', 'x', 'x'])
}, { visible: false })
