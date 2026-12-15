function isSubsequence(s, t) {
  let i = 0
  for (const ch of t) {
    if (i < s.length && ch === s[i]) i++
  }
  return i === s.length
}
