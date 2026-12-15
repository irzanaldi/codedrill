import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadQuestions, loadQuestion } from '../loader.ts'

test('loads all questions with required fields', () => {
  const qs = loadQuestions()
  const add = qs.find((q) => q.slug === '_fixture-add')
  assert.ok(add, 'fixture question should be found')
  assert.equal(add.title, 'Add')
  assert.match(add.starter, /function add/)
})

test('loads a single question by slug with tests + solution', () => {
  const q = loadQuestion('_fixture-add')
  assert.match(q.solution, /return a \+ b/)
  assert.match(q.tests, /test\('adds'/)
})
