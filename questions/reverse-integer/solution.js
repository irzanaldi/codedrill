function reverseInt(n) {
  const sign = Math.sign(n)
  const reversed = Number(String(Math.abs(n)).split('').reverse().join(''))
  return sign * reversed
}
