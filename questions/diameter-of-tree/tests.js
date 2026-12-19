const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree has diameter 0', () => {
  expect(diameterOfBinaryTree(null)).toBe(0)
})

test('a single node has diameter 0', () => {
  expect(diameterOfBinaryTree(leaf(1))).toBe(0)
})

test('finds a path through the root', () => {
  expect(diameterOfBinaryTree(node(1, node(2, leaf(4), leaf(5)), leaf(3)))).toBe(3)
})

test('a single edge has diameter 1', () => {
  expect(diameterOfBinaryTree(node(1, leaf(2), null))).toBe(1)
}, { visible: false })
