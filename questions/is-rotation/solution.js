function isRotation(a, b) {
  if (a.length !== b.length) return false
  return (a + a).includes(b)
}
