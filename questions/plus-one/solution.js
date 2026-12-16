function plusOne(digits) {
  const result = [...digits]
  for (let i = result.length - 1; i >= 0; i--) {
    if (result[i] < 9) {
      result[i]++
      return result
    }
    result[i] = 0
  }
  return [1, ...result]
}
