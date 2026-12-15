function mostFrequentChar(str) {
  const counts = {}
  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1
  let best = str[0]
  let bestCount = 0
  for (const ch of str) {
    if (counts[ch] > bestCount) {
      best = ch
      bestCount = counts[ch]
    }
  }
  return best
}
