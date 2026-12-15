test('does not fire before the wait elapses', () => {
  let calls = 0
  const d = debounce(() => { calls++ }, 100)
  d(); d(); d()
  expect(calls).toBe(0)
})

test('fires once after the wait', () => {
  let calls = 0
  const d = debounce(() => { calls++ }, 100)
  d(); d(); d()
  clock.tick(100)
  expect(calls).toBe(1)
})

test('each call restarts the timer', () => {
  let calls = 0
  const d = debounce(() => { calls++ }, 100)
  d()
  clock.tick(99)
  d()
  clock.tick(99)
  expect(calls).toBe(0)
  clock.tick(1)
  expect(calls).toBe(1)
}, { visible: false })

test('fires with the latest arguments', () => {
  const seen = []
  const d = debounce((x) => seen.push(x), 100)
  d(1); d(2); d(3)
  clock.tick(100)
  expect(seen).toEqual([3])
}, { visible: false })
