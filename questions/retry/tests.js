test('succeeds on the first try without retrying', async () => {
  let calls = 0
  const fn = () => { calls++; return Promise.resolve('ok') }
  expect(await retry(fn, 3)).toBe('ok')
  expect(calls).toBe(1)
})

test('retries until it succeeds', async () => {
  let calls = 0
  const fn = () => { calls++; return calls < 3 ? Promise.reject('fail') : Promise.resolve('ok') }
  expect(await retry(fn, 3)).toBe('ok')
  expect(calls).toBe(3)
})

test('rejects with the last error after exhausting attempts', async () => {
  let calls = 0
  const fn = () => { calls++; return Promise.reject('always') }
  let err
  try {
    await retry(fn, 2)
  } catch (e) {
    err = e
  }
  expect(err).toBe('always')
  expect(calls).toBe(2)
}, { visible: false })
