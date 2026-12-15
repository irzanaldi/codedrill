test('resolves all values in input order', async () => {
  const r = await all([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)])
  expect(r).toEqual([1, 2, 3])
})

test('resolves to [] for an empty array', async () => {
  expect(await all([])).toEqual([])
})

test('rejects as soon as any input rejects', async () => {
  let err
  try {
    await all([Promise.resolve(1), Promise.reject('boom'), Promise.resolve(3)])
  } catch (e) {
    err = e
  }
  expect(err).toBe('boom')
})

test('treats non-promise values as resolved', async () => {
  expect(await all([1, Promise.resolve(2), 3])).toEqual([1, 2, 3])
}, { visible: false })
