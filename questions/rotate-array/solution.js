function rotate(arr, k) {
  const n = arr.length
  if (n === 0) return []
  const shift = ((k % n) + n) % n
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)]
}
