const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree has 0 nodes', () => {
  expect(countNodes(null)).toBe(0)
})

test('a single node counts as 1', () => {
  expect(countNodes(leaf(1))).toBe(1)
})

test('counts a full level', () => {
  expect(countNodes(node(1, leaf(2), leaf(3)))).toBe(3)
})

test('counts an unbalanced tree', () => {
  expect(countNodes(node(1, node(2, leaf(4), null), leaf(3)))).toBe(4)
}, { visible: false })
