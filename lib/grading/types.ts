export interface TestResult {
  name: string
  passed: boolean
  error?: string
  visible: boolean
}

export interface QuestionMeta {
  id: string
  slug: string
  title: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  tags: string[]
  languages: string[]
}

export interface Question extends QuestionMeta {
  prompt: string // markdown
  starter: string // starter code
  solution: string // reference solution
  tests: string // test harness source
  explanation: string // markdown walkthrough (approach), '' if none
}
