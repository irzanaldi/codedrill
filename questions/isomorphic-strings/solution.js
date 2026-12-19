function isIsomorphic(s, t) {
  if (s.length !== t.length) return false
  const mapST = {}
  const mapTS = {}
  for (let i = 0; i < s.length; i++) {
    const a = s[i]
    const b = t[i]
    if (mapST[a] === undefined && mapTS[b] === undefined) {
      mapST[a] = b
      mapTS[b] = a
    } else if (mapST[a] !== b || mapTS[b] !== a) {
      return false
    }
  }
  return true
}
