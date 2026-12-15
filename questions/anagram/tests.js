test('detects a simple anagram', () => {
  expect(isAnagram('listen', 'silent')).toBe(true)
})

test('rejects non-anagrams', () => {
  expect(isAnagram('hello', 'world')).toBe(false)
})

test('is case-insensitive and ignores spaces', () => {
  expect(isAnagram('Dormitory', 'Dirty Room')).toBe(true)
})

test('strings of different letter counts are not anagrams', () => {
  expect(isAnagram('abc', 'abcd')).toBe(false)
}, { visible: false })
