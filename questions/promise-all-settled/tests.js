test('reports fulfilled and rejected outcomes in order', async () => {
  const r = await allSettled([Promise.resolve(1), Promise.reject('e')])
  expect(r).toEqual([
    { status: 'fulfilled', value: 1 },
    { status: 'rejected', reason: 'e' },
  ])
})

test('never rejects even when all reject', async () => {
  const r = await allSettled([Promise.reject('a'), Promise.reject('b')])
  expect(r).toEqual([
    { status: 'rejected', reason: 'a' },
    { status: 'rejected', reason: 'b' },
  ])
})

test('resolves to [] for an empty array', async () => {
  expect(await allSettled([])).toEqual([])
}, { visible: false })
