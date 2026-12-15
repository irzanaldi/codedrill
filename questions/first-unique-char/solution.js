function firstUniqChar(str) {
  const counts = {}
  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1
  for (let i = 0; i < str.length; i++) {
    if (counts[str[i]] === 1) return i
  }
  return -1
}
