function reverseString(chars) {
  let lo = 0
  let hi = chars.length - 1
  while (lo < hi) {
    const tmp = chars[lo]
    chars[lo] = chars[hi]
    chars[hi] = tmp
    lo++
    hi--
  }
  return chars
}
