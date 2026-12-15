import type { TestResult } from '@/lib/grading/types'
import styles from './TestResults.module.css'

export function TestResults({
  results,
  running,
}: {
  results: TestResult[] | null
  running: boolean
}) {
  if (running) return <p className={styles.muted}>Running…</p>
  if (!results) return <p className={styles.muted}>Run your code to see test results.</p>

  const passed = results.filter((r) => r.passed).length
  const all = passed === results.length

  return (
    <div>
      <p className={all ? styles.allPass : styles.someFail}>
        {passed}/{results.length} passed
      </p>
      <ul className={styles.list}>
        {results.map((r, i) => (
          <li key={i} className={r.passed ? styles.pass : styles.fail}>
            <span className={styles.icon}>{r.passed ? '✓' : '✗'}</span>
            {/* Hidden tests never reveal their name or error — they guard
                against hard-coded answers. */}
            <span className={styles.name}>{r.visible ? r.name : 'Hidden test'}</span>
            {!r.passed && r.visible && r.error && (
              <pre className={styles.err}>{r.error}</pre>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
