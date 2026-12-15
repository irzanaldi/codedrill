function countDigits(str) {
  return (str.match(/[0-9]/g) || []).length
}
