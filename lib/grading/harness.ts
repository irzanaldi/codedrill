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
 * Pure and side-effect free — runnable in node or a Web Worker.
 */
export function runHarness(userCode: string, testCode: string): TestResult[] {
  const results: TestResult[] = []
  const clock = createFakeClock()
  const expect = makeExpect()

  const test = (name: string, cb: () => void, opts?: { visible?: boolean }) => {
    const visible = opts?.visible !== false
    try {
      cb()
      results.push({ name, passed: true, visible })
    } catch (e) {
      results.push({ name, passed: false, error: (e as Error).message, visible })
    }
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
  }

  return results
}
