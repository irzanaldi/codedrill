function moveZeroes(arr) {
  const nonZero = arr.filter((x) => x !== 0)
  const zeros = arr.filter((x) => x === 0)
  return [...nonZero, ...zeros]
}
