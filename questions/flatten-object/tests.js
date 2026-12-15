test('flattens one level of nesting', () => {
  expect(flattenObject({ a: { b: 1 }, c: 2 })).toEqual({ 'a.b': 1, c: 2 })
})

test('flattens deep nesting', () => {
  expect(flattenObject({ a: { b: { c: 3 } } })).toEqual({ 'a.b.c': 3 })
})

test('leaves a flat object unchanged', () => {
  expect(flattenObject({ x: 1 })).toEqual({ x: 1 })
})

test('handles multiple nested branches', () => {
  expect(flattenObject({ a: { b: 1, c: 2 }, d: 3 })).toEqual({ 'a.b': 1, 'a.c': 2, d: 3 })
}, { visible: false })
