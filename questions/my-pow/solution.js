function myPow(x, n) {
  if (n < 0) return 1 / myPow(x, -n)
  let result = 1
  let base = x
  let exp = n
  while (exp > 0) {
    if (exp % 2 === 1) result *= base
    base *= base
    exp = Math.floor(exp / 2)
  }
  return result
}
