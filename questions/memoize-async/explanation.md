## Approach
Keep a `Map` from a JSON-serialized argument list to the **promise** `fn` returned; on a repeat call with the same args, hand back that stored promise instead of invoking `fn` again.

## Why it works
Caching the promise itself — not the resolved value — is the key move. If a second call arrives while the first is still pending, both share the one in-flight `fn` invocation, so `fn` runs exactly once per distinct argument set. `JSON.stringify(args)` gives a stable string key (safe because args are assumed JSON-serializable). `Promise.resolve(fn(...))` normalizes sync or async returns to a promise. Trade-off: a rejected promise stays cached, so failures aren't retried.

## Steps
1. `load(2)` — key `"[2]"` absent → call `fn`, store the promise, return it (`calls === 1`).
2. `load(2)` again — key present → return the cached promise, `fn` not called.
3. `load(3)` — new key → `fn` runs again (`calls === 2`).

## Complexity
Time O(1) per call beyond the `JSON.stringify` of the arguments. Space O(d) for d distinct argument sets cached.
