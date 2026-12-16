const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('an empty tree is symmetric', () => {
  expect(isSymmetric(null)).toBe(true)
})

test('a mirror tree is symmetric', () => {
  expect(isSymmetric(node(1, node(2, leaf(3), leaf(4)), node(2, leaf(4), leaf(3))))).toBe(true)
})

test('a non-mirror tree is not symmetric', () => {
  expect(isSymmetric(node(1, node(2, null, leaf(3)), node(2, null, leaf(3))))).toBe(false)
})

test('a single node is symmetric', () => {
  expect(isSymmetric(leaf(1))).toBe(true)
}, { visible: false })
