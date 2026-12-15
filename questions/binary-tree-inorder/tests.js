const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree yields an empty array', () => {
  expect(inorderTraversal(null)).toEqual([])
})

test('a single node yields one value', () => {
  expect(inorderTraversal(leaf(1))).toEqual([1])
})

test('traverses left, node, right', () => {
  expect(inorderTraversal(node(1, null, node(2, leaf(3), null)))).toEqual([1, 3, 2])
})

test('traverses a balanced tree in sorted order', () => {
  expect(inorderTraversal(node(2, leaf(1), leaf(3)))).toEqual([1, 2, 3])
}, { visible: false })
