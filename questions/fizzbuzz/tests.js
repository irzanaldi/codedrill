test('handles the first five', () => {
  expect(fizzBuzz(5)).toEqual([1, 2, 'Fizz', 4, 'Buzz'])
})

test('uses FizzBuzz for multiples of 15', () => {
  expect(fizzBuzz(15)[14]).toBe('FizzBuzz')
})

test('fizzes on 3 and buzzes on 10', () => {
  const r = fizzBuzz(10)
  expect(r[2]).toBe('Fizz')
  expect(r[9]).toBe('Buzz')
})

test('n = 1 returns a single number', () => {
  expect(fizzBuzz(1)).toEqual([1])
}, { visible: false })
