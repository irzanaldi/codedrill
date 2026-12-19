const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree has depth 0', () => {
  expect(minDepth(null)).toBe(0)
})

test('a single node has depth 1', () => {
  expect(minDepth(leaf(1))).toBe(1)
})

test('takes the shortest path to a leaf', () => {
  expect(minDepth(node(3, leaf(9), node(20, leaf(15), leaf(7))))).toBe(2)
})

test('does not treat a one-child node as a leaf', () => {
  expect(minDepth(node(1, null, node(2, null, leaf(3))))).toBe(3)
}, { visible: false })
