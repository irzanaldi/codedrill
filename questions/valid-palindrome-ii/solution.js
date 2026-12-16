function validPalindrome(s) {
  const isPal = (lo, hi) => {
    while (lo < hi) {
      if (s[lo] !== s[hi]) return false
      lo++
      hi--
    }
    return true
  }
  let lo = 0
  let hi = s.length - 1
  while (lo < hi) {
    if (s[lo] !== s[hi]) {
      return isPal(lo + 1, hi) || isPal(lo, hi - 1)
    }
    lo++
    hi--
  }
  return true
}
