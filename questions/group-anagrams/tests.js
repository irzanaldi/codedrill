test('groups anagrams together', () => {
  expect(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])).toEqual([
    ['eat', 'tea', 'ate'],
    ['tan', 'nat'],
    ['bat'],
  ])
})

test('each word in its own group when none match', () => {
  expect(groupAnagrams(['abc', 'def'])).toEqual([['abc'], ['def']])
})

test('an empty input yields no groups', () => {
  expect(groupAnagrams([])).toEqual([])
}, { visible: false })
