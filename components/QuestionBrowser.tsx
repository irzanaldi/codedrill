'use client'

import { useMemo, useState } from 'react'
import type { QuestionMeta } from '@/lib/grading/types'
import { QuestionCard } from './QuestionCard'
import styles from './QuestionBrowser.module.css'

const CATEGORY_ORDER = ['FE Utils', 'Async', 'Strings', 'Arrays', 'Numbers', 'Objects', 'Trees', 'Graphs', 'Stack', 'DP', 'Backtracking']

function orderCategories(cats: string[]): string[] {
  const rank = (c: string) => {
    const i = CATEGORY_ORDER.indexOf(c)
    return i === -1 ? CATEGORY_ORDER.length : i
  }
  return [...cats].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
}

export function QuestionBrowser({ questions }: { questions: QuestionMeta[] }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const categories = useMemo(
    () => orderCategories([...new Set(questions.map((q) => q.category))]),
    [questions],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return questions.filter((item) => {
      if (category !== 'All' && item.category !== category) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [questions, category, query])

  const countFor = (cat: string) =>
    cat === 'All' ? questions.length : questions.filter((q) => q.category === cat).length

  return (
    <div>
      <div className={styles.controls}>
        <input
          className={styles.search}
          type="search"
          placeholder="Search questions…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search questions"
        />
        <div className={styles.chips}>
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              className={cat === category ? styles.chipActive : styles.chip}
              onClick={() => setCategory(cat)}
            >
              {cat} <span className={styles.count}>{countFor(cat)}</span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>No questions match your search.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((q) => (
            <QuestionCard key={q.slug} question={q} />
          ))}
        </div>
      )}
    </div>
  )
}
