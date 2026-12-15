import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runHarness } from '../harness.ts'

const THROTTLE_SOLUTION = `
function throttle(fn, wait) {
  let last = -Infinity
  return function (...args) {
    const now = Date.now()
    if (now - last >= wait) { last = now; return fn.apply(this, args) }
  }
}
`

const THROTTLE_TESTS = `
test('runs on leading edge', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t(); expect(calls).toBe(1)
})
test('suppresses within window, runs after wait', () => {
  let calls = 0
  const t = throttle(() => { calls++ }, 100)
  t(); t(); t(); expect(calls).toBe(1)
  clock.tick(100)
  t(); expect(calls).toBe(2)
}, { visible: false })
`

test('passes a correct throttle solution', () => {
  const results = runHarness(THROTTLE_SOLUTION, THROTTLE_TESTS)
  assert.deepEqual(
    results.map((r) => r.passed),
    [true, true],
  )
  assert.equal(results[1].visible, false)
})

test('reports failure for a broken solution', () => {
  const broken = `function throttle(fn){ return fn }`
  const results = runHarness(broken, THROTTLE_TESTS)
  assert.equal(results[0].passed, true) // leading call still runs once
  assert.equal(results[1].passed, false) // no throttling -> fails window test
  assert.match(results[1].error ?? '', /expected/)
})

test('captures a thrown runtime error as a failed test', () => {
  const results = runHarness(`function throttle(){ throw new Error('boom') }`, THROTTLE_TESTS)
  assert.equal(results[0].passed, false)
  assert.match(results[0].error ?? '', /boom/)
})
