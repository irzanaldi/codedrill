import { notFound } from 'next/navigation'
import { loadQuestion, loadQuestions } from '@/lib/questions/loader'
import { QuestionWorkspace } from '@/components/QuestionWorkspace'

export function generateStaticParams() {
  return loadQuestions()
    .filter((q) => !q.slug.startsWith('_'))
    .map((q) => ({ slug: q.slug }))
}

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  let question
  try {
    question = loadQuestion(slug)
  } catch {
    notFound()
  }

  // Never send the reference solution to the client.
  const { solution: _solution, ...clientQuestion } = question
  return <QuestionWorkspace question={clientQuestion} />
}
