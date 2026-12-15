function gcd(a, b) {
  while (b !== 0) {
    const t = b
    b = a % b
    a = t
  }
  return a
}
