function numDecodings(s) {
  if (s.length === 0 || s[0] === '0') return 0
  let prev2 = 1
  let prev1 = 1
  for (let i = 1; i < s.length; i++) {
    let curr = 0
    if (s[i] !== '0') curr += prev1
    const two = Number(s[i - 1] + s[i])
    if (two >= 10 && two <= 26) curr += prev2
    prev2 = prev1
    prev1 = curr
  }
  return prev1
}
