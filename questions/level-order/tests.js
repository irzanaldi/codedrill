const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree yields no levels', () => {
  expect(levelOrder(null)).toEqual([])
})

test('a single node is one level', () => {
  expect(levelOrder(leaf(1))).toEqual([[1]])
})

test('groups values by depth', () => {
  expect(levelOrder(node(3, leaf(9), node(20, leaf(15), leaf(7))))).toEqual([[3], [9, 20], [15, 7]])
})

test('handles a balanced two-level tree', () => {
  expect(levelOrder(node(1, leaf(2), leaf(3)))).toEqual([[1], [2, 3]])
}, { visible: false })
