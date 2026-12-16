test('reaches the end', () => {
  expect(canJump([2, 3, 1, 1, 4])).toBe(true)
})

test('gets stuck at a zero', () => {
  expect(canJump([3, 2, 1, 0, 4])).toBe(false)
})

test('a single element is already at the end', () => {
  expect(canJump([0])).toBe(true)
})

test('can coast over zeros it never lands past', () => {
  expect(canJump([2, 0, 0])).toBe(true)
}, { visible: false })
