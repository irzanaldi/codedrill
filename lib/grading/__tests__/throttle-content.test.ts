import { test } from 'node:test'
import assert from 'node:assert/strict'
import { runHarness } from '../harness.ts'
import { loadQuestions, loadQuestion } from '../../questions/loader.ts'

// Content guard: every shipped question's reference solution must pass
// every one of its own tests. Catches typos / drift in question content.
for (const q of loadQuestions()) {
  test(`reference solution passes all tests: ${q.slug}`, async () => {
    const results = await runHarness(q.solution, q.tests)
    assert.ok(results.length > 0, `${q.slug} has no tests`)
    for (const r of results) {
      assert.equal(r.passed, true, `${q.slug} > "${r.name}" failed: ${r.error ?? ''}`)
    }
  })

  test(`starter is distinct from solution: ${q.slug}`, () => {
    assert.notEqual(q.starter.trim(), q.solution.trim(), `${q.slug} starter equals solution`)
  })
}

test('throttle question has a hidden (visible:false) test', async () => {
  const q = loadQuestion('throttle')
  const results = await runHarness(q.solution, q.tests)
  assert.ok(
    results.some((r) => r.visible === false),
    'throttle should ship at least one hidden test',
  )
})
