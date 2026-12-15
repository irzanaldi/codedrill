/// <reference lib="webworker" />
import { runHarness } from '../grading/harness.ts'

// Runs in a Web Worker: no DOM access, its own global scope, terminable on
// timeout by the host. Receives {userCode, testCode}, grades, posts results.
self.onmessage = (e: MessageEvent) => {
  const { userCode, testCode } = e.data as { userCode: string; testCode: string }
  runHarness(userCode, testCode)
    .then((results) => {
      ;(self as unknown as Worker).postMessage({ ok: true, results })
    })
    .catch((err) => {
      ;(self as unknown as Worker).postMessage({ ok: false, error: (err as Error).message })
    })
}
