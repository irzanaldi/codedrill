test('keeps existing keys and adds missing ones', () => {
  expect(defaults({ a: 1 }, { a: 9, b: 2 })).toEqual({ a: 1, b: 2 })
})

test('fills an empty object entirely', () => {
  expect(defaults({}, { x: 1 })).toEqual({ x: 1 })
})

test('adds nothing when there are no defaults', () => {
  expect(defaults({ a: 1 }, {})).toEqual({ a: 1 })
})

test('merges several missing keys', () => {
  expect(defaults({ x: 1 }, { y: 2, z: 3 })).toEqual({ x: 1, y: 2, z: 3 })
}, { visible: false })
