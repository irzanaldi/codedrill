test('one pair has one combination', () => {
  expect(generateParenthesis(1)).toEqual(['()'])
})

test('two pairs have two combinations', () => {
  expect(generateParenthesis(2)).toEqual(['(())', '()()'])
})

test('three pairs in deterministic order', () => {
  expect(generateParenthesis(3)).toEqual(['((()))', '(()())', '(())()', '()(())', '()()()'])
})

test('zero pairs yields the empty string', () => {
  expect(generateParenthesis(0)).toEqual([''])
}, { visible: false })
