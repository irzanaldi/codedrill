## Approach
Keep one pending timer id in a closure; every call cancels the previous timer with `clearTimeout` and schedules a fresh `setTimeout`, so only the final call in a burst survives.

## Why it works
Each invocation resets the clock: `clearTimeout(timer)` throws away the previously scheduled call before it can fire, and a new `setTimeout` starts the `wait` window over. Only when `wait` ms pass with no new call does the callback finally run. The arrow callback closes over the current `this` and `args`, so the *latest* call's receiver and arguments are forwarded. The fake clock drives `setTimeout`/`clearTimeout`, so `clock.tick(wait)` is what releases the pending call.

## Steps
1. On each call, `clearTimeout(timer)`.
2. `timer = setTimeout(() => fn.apply(this, args), wait)`.

Trace `save(); save(); save()`: the first two timers are cleared; only the third's timer fires, `wait` ms after the last call.

## Complexity
Time O(1) per call. Space O(1).
