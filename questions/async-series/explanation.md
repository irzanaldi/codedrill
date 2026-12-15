## Approach
Fold the task array into a single promise chain so each task starts only inside the previous task's `.then` callback — strictly one at a time, in order.

## Why it works
`reduce` builds `Promise.resolve().then(run t0).then(run t1)...`. Because `task()` is invoked *inside* the previous link's callback, task n+1 cannot begin until task n has resolved — the opposite of `Promise.all`, which fires everything at once. Each result is pushed as its task settles, so `results` ends up in task order, and the trailing `.then(() => results)` returns it.

## Steps
1. Start from `Promise.resolve()`.
2. The first `.then` runs `task0()`, awaits it, and pushes its result.
3. Only then does the next `.then` run `task1()`, and so on.
4. After the last link resolves, return the `results` array.

## Complexity
Time is the *sum* of all task durations, since they never overlap. Space O(n) for the results and the chain.
