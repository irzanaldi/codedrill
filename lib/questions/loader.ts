import fs from 'node:fs'
import path from 'node:path'
import type { Question, QuestionMeta } from '../grading/types.ts'

const DIR = path.join(process.cwd(), 'questions')

export function loadQuestions(): Question[] {
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => loadQuestion(d.name))
}

export function loadQuestion(slug: string): Question {
  const base = path.join(DIR, slug)
  const meta = JSON.parse(fs.readFileSync(path.join(base, 'meta.json'), 'utf8')) as QuestionMeta
  const read = (f: string) => fs.readFileSync(path.join(base, f), 'utf8')
  const readOptional = (f: string) => {
    try {
      return fs.readFileSync(path.join(base, f), 'utf8')
    } catch {
      return ''
    }
  }
  return {
    ...meta,
    slug,
    prompt: read('prompt.md'),
    starter: read('starter.js'),
    solution: read('solution.js'),
    tests: read('tests.js'),
    explanation: readOptional('explanation.md'),
  }
}
