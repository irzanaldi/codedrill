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

test('passes a correct throttle solution', async () => {
  const results = await runHarness(THROTTLE_SOLUTION, THROTTLE_TESTS)
  assert.deepEqual(
    results.map((r) => r.passed),
    [true, true],
  )
  assert.equal(results[1].visible, false)
})

test('reports failure for a broken solution', async () => {
  const broken = `function throttle(fn){ return fn }`
  const results = await runHarness(broken, THROTTLE_TESTS)
  assert.equal(results[0].passed, true) // leading call still runs once
  assert.equal(results[1].passed, false) // no throttling -> fails window test
  assert.match(results[1].error ?? '', /expected/)
})

test('captures a thrown runtime error as a failed test', async () => {
  const results = await runHarness(`function throttle(){ throw new Error('boom') }`, THROTTLE_TESTS)
  assert.equal(results[0].passed, false)
  assert.match(results[0].error ?? '', /boom/)
})

test('awaits async test callbacks (promise questions)', async () => {
  const solution = `
    function all(promises) {
      return Promise.all(promises)
    }
  `
  const tests = `
    test('resolves all values', async () => {
      const r = await all([Promise.resolve(1), Promise.resolve(2)])
      expect(r).toEqual([1, 2])
    })
    test('rejects if any input rejects', async () => {
      let err
      try { await all([Promise.resolve(1), Promise.reject('boom')]) } catch (e) { err = e }
      expect(err).toBe('boom')
    })
  `
  const results = await runHarness(solution, tests)
  assert.deepEqual(
    results.map((r) => r.passed),
    [true, true],
  )
})

test('an async test that rejects is reported as failed', async () => {
  const results = await runHarness(
    `function f() { return Promise.reject(new Error('nope')) }`,
    `test('t', async () => { await f() })`,
  )
  assert.equal(results[0].passed, false)
  assert.match(results[0].error ?? '', /nope/)
})
