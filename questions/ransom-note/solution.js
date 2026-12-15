function canConstruct(note, magazine) {
  const counts = {}
  for (const ch of magazine) counts[ch] = (counts[ch] || 0) + 1
  for (const ch of note) {
    if (!counts[ch]) return false
    counts[ch] -= 1
  }
  return true
}
