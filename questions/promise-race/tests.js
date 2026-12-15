test('resolves with the first settled value', async () => {
  expect(await race([Promise.resolve('a'), Promise.resolve('b')])).toBe('a')
})

test('rejects when the first to settle rejects', async () => {
  let err
  try {
    await race([Promise.reject('x'), Promise.resolve('y')])
  } catch (e) {
    err = e
  }
  expect(err).toBe('x')
}, { visible: false })
