# CodeDrill

Practice coding-interview questions in the browser with instant, **auto-graded** feedback. Write your solution in a real editor, hit **Run tests**, and see which cases pass — including hidden ones that stop you from hard-coding answers.

**50 questions** across 6 categories: FE Utils, Async, Strings, Arrays, Numbers, Objects.

## Features

- **In-browser editor** (Monaco) with syntax highlighting.
- **Auto-grading** against a per-question test suite, run in a sandboxed Web Worker (no DOM access, killed on timeout → infinite loops can't hang the page).
- **Deterministic timing tests** via a fake clock, so `throttle` / `debounce` are testable with `clock.tick(ms)`.
- **Async support** — `Promise.all`, `promisify`, `retry`, … are graded by awaiting async test callbacks.
- **Hidden tests** (`{ visible: false }`) that report pass/fail without leaking their name or assertion.
- **Category filter + search**, and **progress saved** to `localStorage` (solved state + your last code per question).
- Solutions are stripped server-side and never shipped to the client.

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19**, TypeScript.
- **Monaco** editor, `react-markdown` for prompts, CSS Modules.
- Tests: **`node --test`** (Node's built-in runner) with native TS type-stripping — zero test dependencies.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # grading core + every question's reference solution
npm run build   # production build
```

## Architecture

```
lib/grading/     grading core: harness (new Function + injected test/expect/clock), assert, fakeClock
lib/sandbox/     Web Worker + timeout kill-switch
lib/questions/   filesystem loader (one folder per question)
components/      Editor, TestResults, QuestionWorkspace, QuestionBrowser, QuestionCard
app/             list page + /questions/[slug]
questions/       the question content (git-as-CMS)
```

### Adding a question

Drop a folder in `questions/<slug>/` with five files:

```
meta.json     id, slug, title, difficulty, category, tags, languages
prompt.md     the problem statement (markdown)
starter.js    starter code shown in the editor
solution.js   reference solution (server-side only)
tests.js      test(name, cb, opts?) + expect(...).toBe/.toEqual
```

A content-guard test automatically verifies that every reference solution passes its own tests on `npm test`.

## Roadmap

- Multi-language support (Go, etc.) via a self-hosted execution engine.
- More questions and difficulty tiers.
