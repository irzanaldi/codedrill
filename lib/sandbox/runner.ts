import type { TestResult } from '../grading/types.ts'

/**
 * Run user code + a test suite in a Web Worker, with a timeout kill-switch.
 *
 * The worker has no DOM access and is terminated if it exceeds `timeoutMs`
 * (catches infinite loops). Since the only code that runs is the user's own, in
 * their own tab, the blast radius is themselves — cross-origin iframe hardening
 * is a P1.5 follow-up.
 */
export function runInSandbox(
  userCode: string,
  testCode: string,
  timeoutMs = 3000,
): Promise<TestResult[]> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url))

    const timer = setTimeout(() => {
      worker.terminate()
      resolve([
        { name: 'timeout', passed: false, error: `Exceeded ${timeoutMs}ms (infinite loop?)`, visible: true },
      ])
    }, timeoutMs)

    worker.onmessage = (e: MessageEvent) => {
      clearTimeout(timer)
      worker.terminate()
      const data = e.data as { ok: boolean; results?: TestResult[]; error?: string }
      resolve(
        data.ok && data.results
          ? data.results
          : [{ name: 'error', passed: false, error: data.error ?? 'unknown error', visible: true }],
      )
    }

    worker.onerror = (err: ErrorEvent) => {
      clearTimeout(timer)
      worker.terminate()
      resolve([{ name: 'error', passed: false, error: err.message, visible: true }])
    }

    worker.postMessage({ userCode, testCode })
  })
}
