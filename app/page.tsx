import { loadQuestions } from '@/lib/questions/loader'
import type { QuestionMeta } from '@/lib/grading/types'
import { QuestionBrowser } from '@/components/QuestionBrowser'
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
      <QuestionBrowser questions={questions} />
    </main>
  )
}
