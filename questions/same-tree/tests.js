const leaf = (v) => ({ val: v, left: null, right: null })
const node = (v, l, r) => ({ val: v, left: l, right: r })

test('two empty trees are the same', () => {
  expect(isSameTree(null, null)).toBe(true)
})

test('identical trees match', () => {
  expect(isSameTree(node(1, leaf(2), leaf(3)), node(1, leaf(2), leaf(3)))).toBe(true)
})

test('different structure does not match', () => {
  expect(isSameTree(node(1, leaf(2), null), node(1, null, leaf(2)))).toBe(false)
})

test('different values do not match', () => {
  expect(isSameTree(node(1, leaf(2), leaf(3)), node(1, leaf(2), leaf(4)))).toBe(false)
}, { visible: false })
