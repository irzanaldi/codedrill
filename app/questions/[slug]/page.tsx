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

  // The reference solution ships to the client so the workspace can offer a
  // "Show solution" reveal — this is a learning tool, not a graded exam.
  return <QuestionWorkspace question={question} />
}
