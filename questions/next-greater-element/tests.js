test('handles repeats and a trailing drop', () => {
  expect(nextGreater([2, 1, 2, 4, 3])).toEqual([4, 2, 4, -1, -1])
})

test('strictly increasing points to the next', () => {
  expect(nextGreater([1, 2, 3])).toEqual([2, 3, -1])
})

test('strictly decreasing has no greater element', () => {
  expect(nextGreater([3, 2, 1])).toEqual([-1, -1, -1])
})

test('a single element has no greater element', () => {
  expect(nextGreater([5])).toEqual([-1])
}, { visible: false })
