function isValid(s) {
  const close = { ')': '(', ']': '[', '}': '{' }
  const stack = []
  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch)
    } else if (close[ch]) {
      if (stack.pop() !== close[ch]) return false
    }
  }
  return stack.length === 0
}
