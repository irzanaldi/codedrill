test('finds the first unique character', () => {
  expect(firstUniqChar('leetcode')).toBe(0)
})

test('skips repeated characters', () => {
  expect(firstUniqChar('loveleetcode')).toBe(2)
})

test('returns -1 when every character repeats', () => {
  expect(firstUniqChar('aabb')).toBe(-1)
})

test('handles a unique character at the end', () => {
  expect(firstUniqChar('aabbc')).toBe(4)
}, { visible: false })
