function longestPalindrome(s) {
  if (s.length < 1) return ''
  let start = 0
  let end = 0
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--
      r++
    }
    return r - l - 1
  }
  for (let i = 0; i < s.length; i++) {
    const len = Math.max(expand(i, i), expand(i, i + 1))
    if (len > end - start + 1) {
      start = i - Math.floor((len - 1) / 2)
      end = i + Math.floor(len / 2)
    }
  }
  return s.slice(start, end + 1)
}
