## Approach
Return a wrapper that calls the Node-style `fn` with the original arguments plus a synthesized `(err, data)` callback, and bridges that callback to a promise's `resolve`/`reject`.

## Why it works
The Node convention is error-first: a truthy `err` means failure, otherwise the second argument is the result. The injected callback encodes exactly that — `err` → `reject(err)`, else `resolve(data)`. Spreading `...args` and then appending the callback keeps it last, where `fn` expects it. Using a regular `function` with `fn.call(this, ...)` forwards the caller's `this`, so methods stay correctly bound.

## Steps
1. `addAsync(2, 3)` calls `add(2, 3, cb)`.
2. `add` invokes `cb(null, 5)` → `err` is falsy → `resolve(5)`.
3. The returned promise fulfills with `5`.

## Complexity
Time and Space O(1) for the wrapper itself, plus whatever `fn` costs.
