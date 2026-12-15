const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree stays empty', () => {
  expect(invertTree(null)).toBe(null)
})

test('swaps two leaves', () => {
  expect(invertTree(node(2, leaf(1), leaf(3)))).toEqual(node(2, leaf(3), leaf(1)))
})

test('inverts a full tree', () => {
  const tree = node(4, node(2, leaf(1), leaf(3)), node(7, leaf(6), leaf(9)))
  const expected = node(4, node(7, leaf(9), leaf(6)), node(2, leaf(3), leaf(1)))
  expect(invertTree(tree)).toEqual(expected)
})

test('swaps a lone child across sides', () => {
  expect(invertTree(node(1, leaf(2), null))).toEqual(node(1, null, leaf(2)))
}, { visible: false })
