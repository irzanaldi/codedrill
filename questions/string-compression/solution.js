function compress(str) {
  let out = ''
  let i = 0
  while (i < str.length) {
    let count = 1
    while (i + count < str.length && str[i + count] === str[i]) count++
    out += str[i] + count
    i += count
  }
  return out
}
