## Approach
Kick off every promise at once, store each resolved value at its own index, and resolve the outer promise when a `remaining` counter reaches zero; reject immediately if any input rejects.

## Why it works
All promises are subscribed in the same synchronous `forEach`, so they run concurrently. Writing `results[i] = value` by index — rather than pushing on completion — preserves input order regardless of which finishes first. The `remaining` counter detects completion without re-scanning. Passing `reject` as the second `.then` handler means the first rejection settles the outer promise; since a promise settles only once, later results are harmlessly ignored. An empty input resolves to `[]` immediately.

## Steps
1. Initialize `remaining = n`; if `0`, resolve `[]`.
2. For each promise, on fulfill: save at index `i`, decrement `remaining`.
3. When `remaining === 0`, resolve `results`; on any reject, reject at once.

## Complexity
Time approximately the slowest input, since work overlaps; O(n) bookkeeping. Space O(n) for the results.
