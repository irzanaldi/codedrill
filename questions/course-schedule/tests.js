test('a simple chain is finishable', () => {
  expect(canFinish(2, [[1, 0]])).toBe(true)
})

test('a 2-cycle is not finishable', () => {
  expect(canFinish(2, [[1, 0], [0, 1]])).toBe(false)
})

test('no prerequisites is finishable', () => {
  expect(canFinish(1, [])).toBe(true)
})

test('a longer dependency chain is finishable', () => {
  expect(canFinish(4, [[1, 0], [2, 1], [3, 2]])).toBe(true)
}, { visible: false })
