const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree has depth 0', () => {
  expect(maxDepth(null)).toBe(0)
})

test('a single node has depth 1', () => {
  expect(maxDepth(leaf(1))).toBe(1)
})

test('counts a left-leaning chain', () => {
  expect(maxDepth(node(1, leaf(2), null))).toBe(2)
})

test('finds the deepest path in a bushy tree', () => {
  expect(maxDepth(node(3, leaf(9), node(20, leaf(15), leaf(7))))).toBe(3)
}, { visible: false })
