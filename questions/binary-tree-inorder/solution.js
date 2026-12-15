function inorderTraversal(root) {
  const res = []
  const walk = (node) => {
    if (node === null) return
    walk(node.left)
    res.push(node.val)
    walk(node.right)
  }
  walk(root)
  return res
}
