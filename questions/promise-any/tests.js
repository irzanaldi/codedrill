test('resolves with the first fulfilled value', async () => {
  expect(await any([Promise.reject('a'), Promise.resolve('b')])).toBe('b')
})

test('ignores later fulfillments', async () => {
  expect(await any([Promise.resolve(1), Promise.resolve(2)])).toBe(1)
})

test('rejects with all reasons when every promise rejects', async () => {
  let err
  try {
    await any([Promise.reject('a'), Promise.reject('b')])
  } catch (e) {
    err = e
  }
  expect(err).toEqual(['a', 'b'])
}, { visible: false })
