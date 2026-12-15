import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createFakeClock } from '../fakeClock.ts'

test('does not fire before tick', () => {
  const clock = createFakeClock()
  let fired = false
  clock.api.setTimeout(() => {
    fired = true
  }, 100)
  assert.equal(fired, false)
})

test('fires after enough ticks', () => {
  const clock = createFakeClock()
  let fired = false
  clock.api.setTimeout(() => {
    fired = true
  }, 100)
  clock.tick(99)
  assert.equal(fired, false)
  clock.tick(1)
  assert.equal(fired, true)
})

test('clearTimeout cancels', () => {
  const clock = createFakeClock()
  let n = 0
  const id = clock.api.setTimeout(() => {
    n++
  }, 50)
  clock.api.clearTimeout(id)
  clock.tick(100)
  assert.equal(n, 0)
})

test('Date.now advances with ticks', () => {
  const clock = createFakeClock()
  const t0 = clock.api.Date.now()
  clock.tick(500)
  assert.equal(clock.api.Date.now() - t0, 500)
})
