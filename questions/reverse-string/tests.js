test('reverses an odd-length array', () => {
  expect(reverseString(['h', 'e', 'l', 'l', 'o'])).toEqual(['o', 'l', 'l', 'e', 'h'])
})

test('reverses an even-length array', () => {
  expect(reverseString(['a', 'b'])).toEqual(['b', 'a'])
})

test('a single element is unchanged', () => {
  expect(reverseString(['x'])).toEqual(['x'])
})

test('an empty array stays empty', () => {
  expect(reverseString([])).toEqual([])
}, { visible: false })
