function hasPathSum(root, target) {
  if (root === null) return false
  if (root.left === null && root.right === null) return root.val === target
  const rest = target - root.val
  return hasPathSum(root.left, rest) || hasPathSum(root.right, rest)
}
