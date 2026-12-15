test('runs on the leading edge', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t()
  expect(calls).toBe(1)
})

test('suppresses calls within the window', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t(); t(); t()
  expect(calls).toBe(1)
})

test('runs again after the wait elapses', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t()
  clock.tick(100)
  t()
  expect(calls).toBe(2)
})

test('still suppresses just before the wait elapses', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t()
  clock.tick(99)
  t()
  expect(calls).toBe(1)
}, { visible: false })

test('forwards arguments and this to fn', () => {
  const seen = []
  const ctx = { tag: 'ctx' }
  const t = throttle(function (a, b) { seen.push([this && this.tag, a, b]) }, 100)
  t.call(ctx, 1, 2)
  expect(seen).toEqual([['ctx', 1, 2]])
}, { visible: false })
