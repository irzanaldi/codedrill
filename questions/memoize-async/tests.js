test('returns the resolved value', async () => {
  const load = memoizeAsync(async (id) => id * 2)
  expect(await load(2)).toBe(4)
})

test('caches by arguments and calls fn once', async () => {
  let calls = 0
  const load = memoizeAsync(async (id) => { calls++; return id * 2 })
  await load(2)
  await load(2)
  await load(2)
  expect(calls).toBe(1)
})

test('distinguishes different arguments', async () => {
  let calls = 0
  const load = memoizeAsync(async (id) => { calls++; return id })
  await load(2)
  await load(3)
  await load(2)
  expect(calls).toBe(2)
}, { visible: false })
