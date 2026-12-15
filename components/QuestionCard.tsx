'use client'

import Link from 'next/link'
import type { QuestionMeta } from '@/lib/grading/types'
import { useProgress } from '@/lib/useProgress'
import styles from './QuestionCard.module.css'

export function QuestionCard({ question }: { question: QuestionMeta }) {
  const { progress } = useProgress()
  const solved = progress.solved.includes(question.slug)

  return (
    <Link href={`/questions/${question.slug}`} className={styles.card}>
      <div className={styles.top}>
        <span className={styles.cat}>{question.category}</span>
        <span className={styles.badges}>
          {solved && <span className={styles.solved}>✓ Solved</span>}
          <span className={styles[question.difficulty]}>{question.difficulty}</span>
        </span>
      </div>
      <h3 className={styles.title}>{question.title}</h3>
      <div className={styles.tags}>
        {question.tags.map((t) => (
          <span key={t} className={styles.tag}>
            {t}
          </span>
        ))}
      </div>
    </Link>
  )
}
