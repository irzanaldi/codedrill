'use client'

import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'
import type { Question, TestResult } from '@/lib/grading/types'
import { runInSandbox } from '@/lib/sandbox/runner'
import { useProgress } from '@/lib/useProgress'
import { CodeEditor } from './Editor'
import { TestResults } from './TestResults'
import styles from './QuestionWorkspace.module.css'

export function QuestionWorkspace({ question }: { question: Question }) {
  const { progress, loaded, markSolved, saveCode } = useProgress()
  const [code, setCode] = useState(question.starter)
  const [results, setResults] = useState<TestResult[] | null>(null)
  const [running, setRunning] = useState(false)
  const [restored, setRestored] = useState(false)

  // Restore the user's last code once localStorage has loaded.
  useEffect(() => {
    if (!loaded || restored) return
    const saved = progress.code[question.slug]
    if (saved) setCode(saved)
    setRestored(true)
  }, [loaded, restored, progress, question.slug])

  const run = async () => {
    setRunning(true)
    saveCode(question.slug, code)
    const r = await runInSandbox(code, question.tests)
    setResults(r)
    setRunning(false)
    if (r.length > 0 && r.every((x) => x.passed)) markSolved(question.slug)
  }

  const reset = () => {
    setCode(question.starter)
    setResults(null)
  }

  const solved = progress.solved.includes(question.slug)

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.back}>
          ← All questions
        </Link>
        <div className={styles.titleRow}>
          <h1>{question.title}</h1>
          <span className={styles[question.difficulty]}>{question.difficulty}</span>
          {solved && <span className={styles.solved}>✓ Solved</span>}
        </div>
      </header>

      <div className={styles.panes}>
        <section className={styles.prompt}>
          <div className={styles.markdown}>
            <ReactMarkdown>{question.prompt}</ReactMarkdown>
          </div>
          {question.explanation && (
            <details className={styles.approach}>
              <summary className={styles.approachToggle}>Approach &amp; explanation</summary>
              <div className={styles.approachBody}>
                <ReactMarkdown>{question.explanation}</ReactMarkdown>
              </div>
            </details>
          )}
          <details className={styles.solution}>
            <summary className={styles.solutionToggle}>Show solution</summary>
            <p className={styles.solutionNote}>
              Reference answer — this is what a correct, idiomatic solution looks like. The
              approach is in the hint (blockquote) above; try it yourself first.
            </p>
            <pre className={styles.solutionCode}>
              <code>{question.solution}</code>
            </pre>
          </details>
        </section>

        <section className={styles.work}>
          <div className={styles.editor}>
            <CodeEditor value={code} onChange={setCode} />
          </div>
          <div className={styles.toolbar}>
            <button className={styles.run} onClick={run} disabled={running}>
              {running ? 'Running…' : 'Run tests'}
            </button>
            <button className={styles.reset} onClick={reset} disabled={running}>
              Reset
            </button>
          </div>
          <div className={styles.results}>
            <TestResults results={results} running={running} />
          </div>
        </section>
      </div>
    </div>
  )
}
