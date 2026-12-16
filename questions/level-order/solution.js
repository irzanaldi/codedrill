function levelOrder(root) {
  if (root === null) return []
  const res = []
  let queue = [root]
  while (queue.length > 0) {
    const level = []
    const next = []
    for (const node of queue) {
      level.push(node.val)
      if (node.left) next.push(node.left)
      if (node.right) next.push(node.right)
    }
    res.push(level)
    queue = next
  }
  return res
}
