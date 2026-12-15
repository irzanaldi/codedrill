## Approach
Keep a private `listeners` object mapping each event name to an array of callbacks; `on` appends, `off` filters out by reference, and `emit` iterates and calls each.

## Why it works
The `listeners` object lives in the closure returned by `createEmitter`, so all three methods share the same private state without exposing it. Arrays preserve push order, so `emit` fires listeners in subscription order. `off` removes with `l !== fn`, an *identity* comparison — you must pass the exact same function reference you subscribed with. The `|| []` guards keep `emit`/`off` safe for events that were never subscribed.

## Steps
1. `on`: lazily create the array, then push `fn`.
2. `emit`: look up the array (or `[]`) and call each with `...args`.
3. `off`: replace the array with one excluding `fn`.

## Complexity
`on` O(1); `emit` and `off` O(k) in the listeners for that event. Space O(total listeners).
