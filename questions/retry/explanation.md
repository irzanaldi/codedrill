## Approach
Run `fn` inside a promise chain; if it rejects, recursively call `retry` with one fewer attempt, stopping at the first success or rethrowing the last error when the budget runs out.

## Why it works
`.then(fn)` invokes `fn` and adopts its promise; a success flows straight past `.catch` and out. On rejection, `.catch` checks the budget: if `attempts <= 1` there are no tries left, so it rethrows — that becomes the final rejection, i.e. the *last* error. Otherwise it returns `retry(fn, attempts - 1)`, whose promise the chain adopts, so retries happen one after another. Starting from `Promise.resolve().then(fn)` also catches a *synchronous* throw inside `fn`.

## Steps
1. `retry(flaky, 3)`: 1st call rejects → `attempts` 3 > 1 → recurse with 2.
2. 2nd call rejects → 2 > 1 → recurse with 1.
3. 3rd call resolves `'ok'` → value flows through `.catch` untouched → result `'ok'`.

## Complexity
Time is the sum of the attempt durations (sequential, up to `attempts` tries). Space O(attempts) for the recursive chain.
