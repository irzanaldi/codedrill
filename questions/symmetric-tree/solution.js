function isSymmetric(root) {
  const mirror = (a, b) => {
    if (a === null && b === null) return true
    if (a === null || b === null) return false
    return a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left)
  }
  return root === null ? true : mirror(root.left, root.right)
}
