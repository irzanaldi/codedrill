test('resolves with the callback data', async () => {
  const add = (a, b, cb) => cb(null, a + b)
  expect(await promisify(add)(2, 3)).toBe(5)
})

test('rejects when the callback gets an error', async () => {
  const fail = (cb) => cb('boom')
  let err
  try {
    await promisify(fail)()
  } catch (e) {
    err = e
  }
  expect(err).toBe('boom')
})

test('forwards all leading arguments', async () => {
  const join = (a, b, c, cb) => cb(null, [a, b, c])
  expect(await promisify(join)(1, 2, 3)).toEqual([1, 2, 3])
}, { visible: false })
