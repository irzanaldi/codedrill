test('detects a duplicate', () => {
  expect(containsDuplicate([1, 2, 3, 1])).toBe(true)
})

test('returns false when all are distinct', () => {
  expect(containsDuplicate([1, 2, 3, 4])).toBe(false)
})

test('an empty array has no duplicates', () => {
  expect(containsDuplicate([])).toBe(false)
})

test('detects an immediate duplicate', () => {
  expect(containsDuplicate([1, 1])).toBe(true)
}, { visible: false })
