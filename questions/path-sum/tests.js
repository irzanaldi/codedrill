const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree has no path', () => {
  expect(hasPathSum(null, 0)).toBe(false)
})

test('a single leaf matches its own value', () => {
  expect(hasPathSum(leaf(5), 5)).toBe(true)
  expect(hasPathSum(leaf(5), 1)).toBe(false)
})

test('finds a matching root-to-leaf path', () => {
  expect(hasPathSum(node(1, leaf(2), leaf(3)), 4)).toBe(true)
})

test('sums a deeper path', () => {
  expect(hasPathSum(node(5, node(4, leaf(11), null), leaf(8)), 20)).toBe(true)
}, { visible: false })
