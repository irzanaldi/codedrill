import { loadQuestions } from '@/lib/questions/loader'
import type { QuestionMeta } from '@/lib/grading/types'
import { QuestionCard } from '@/components/QuestionCard'
import styles from './page.module.css'

export default function Home() {
  // Strip code (prompt/starter/solution/tests) so the list payload never ships
  // solutions to the client. Fixtures (prefixed "_") are hidden.
  const questions: QuestionMeta[] = loadQuestions()
    .filter((q) => !q.slug.startsWith('_'))
    .map(({ id, slug, title, difficulty, category, tags, languages }) => ({
      id,
      slug,
      title,
      difficulty,
      category,
      tags,
      languages,
    }))

  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <h1 className={styles.brand}>CodeDrill</h1>
        <p className={styles.tagline}>
          Practice coding-interview questions with instant, auto-graded feedback.
        </p>
      </header>

      {questions.length === 0 ? (
        <p className={styles.empty}>No questions yet.</p>
      ) : (
        <div className={styles.grid}>
          {questions.map((q) => (
            <QuestionCard key={q.slug} question={q} />
          ))}
        </div>
      )}
    </main>
  )
}
