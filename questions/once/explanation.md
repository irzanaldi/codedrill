## Approach
Use closure state — a `called` flag and a stored `result` — to run `fn` on the first invocation only, returning that saved result on every later call.

## Why it works
The `called` boolean guards the body so `fn` executes exactly once; `result` is captured in the closure, so subsequent calls skip the invocation entirely and return the cached value. The first call's `this` and arguments are forwarded via `fn.apply(this, args)` — later calls' arguments are ignored by design.

## Steps
1. Initialize `called = false` and `result` undefined.
2. First call: set `called = true`, store `result = fn.apply(this, args)`.
3. Every call returns `result`.

## Complexity
Time O(1) per call. Space O(1).
