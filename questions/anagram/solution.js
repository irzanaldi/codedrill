function isAnagram(a, b) {
  const normalize = (s) =>
    s.toLowerCase().replace(/\s/g, '').split('').sort().join('')
  return normalize(a) === normalize(b)
}
