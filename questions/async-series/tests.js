test('resolves results in order', async () => {
  const tasks = [() => Promise.resolve(1), () => Promise.resolve(2), () => Promise.resolve(3)]
  expect(await series(tasks)).toEqual([1, 2, 3])
})

test('runs tasks sequentially, not concurrently', async () => {
  const order = []
  const make = (x) => () => {
    order.push('start-' + x)
    return Promise.resolve(x).then((v) => { order.push('end-' + x); return v })
  }
  await series([make(1), make(2)])
  expect(order).toEqual(['start-1', 'end-1', 'start-2', 'end-2'])
})

test('resolves to [] for no tasks', async () => {
  expect(await series([])).toEqual([])
}, { visible: false })
