import type { TestResult } from './types.ts'
import { makeExpect } from './assert.ts'
import { createFakeClock } from './fakeClock.ts'

/**
 * Run a question's test suite against user code, deterministically.
 *
 * User code and test code share a scope (so the user's function is visible to
 * the tests), and timing APIs (setTimeout/clearTimeout/Date) are backed by a
 * controllable fake clock so throttle/debounce-style questions are testable via
 * `clock.tick(ms)`.
 *
 * Test callbacks may be async (return a promise) — they are awaited in
 * definition order — so Promise.all / promisify / retry-style questions work.
 * Async questions should resolve via microtasks (not real timers).
 *
 * Returns a promise; runnable in node or a Web Worker.
 */
export async function runHarness(userCode: string, testCode: string): Promise<TestResult[]> {
  const results: TestResult[] = []
  const clock = createFakeClock()
  const expect = makeExpect()

  // Tests are collected during the synchronous pass, then executed (and
  // awaited) in order afterwards.
  const cases: { name: string; cb: () => unknown; visible: boolean }[] = []
  const test = (name: string, cb: () => unknown, opts?: { visible?: boolean }) => {
    cases.push({ name, cb, visible: opts?.visible !== false })
  }

  const fakeSetInterval = () => {
    throw new Error('setInterval is not supported in the MVP grader')
  }

  try {
    const body = `${userCode}\n;(() => {\n${testCode}\n})();`
    // eslint-disable-next-line @typescript-eslint/no-implied-eval, no-new-func
    const fn = new Function(
      'test',
      'expect',
      'clock',
      'setTimeout',
      'clearTimeout',
      'setInterval',
      'Date',
      body,
    )
    fn(test, expect, clock, clock.api.setTimeout, clock.api.clearTimeout, fakeSetInterval, clock.api.Date)
  } catch (e) {
    results.push({ name: 'compile/run', passed: false, error: (e as Error).message, visible: true })
    return results
  }

  for (const c of cases) {
    try {
      await c.cb()
      results.push({ name: c.name, passed: true, visible: c.visible })
    } catch (e) {
      results.push({ name: c.name, passed: false, error: (e as Error).message, visible: c.visible })
    }
  }

  return results
}
