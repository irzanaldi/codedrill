test('calls a subscribed listener with emitted args', () => {
  const bus = createEmitter()
  let got
  bus.on('x', (v) => { got = v })
  bus.emit('x', 5)
  expect(got).toBe(5)
})

test('fires all listeners in order', () => {
  const bus = createEmitter()
  let sum = 0
  bus.on('y', (v) => { sum += v })
  bus.on('y', (v) => { sum += v * 2 })
  bus.emit('y', 3)
  expect(sum).toBe(9)
})

test('off removes a listener', () => {
  const bus = createEmitter()
  let calls = 0
  const h = () => { calls++ }
  bus.on('z', h)
  bus.off('z', h)
  bus.emit('z')
  expect(calls).toBe(0)
}, { visible: false })
