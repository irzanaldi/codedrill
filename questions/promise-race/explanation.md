## Approach
Subscribe `resolve` and `reject` to every input promise; whichever settles first decides the outcome.

## Why it works
All promises are attached in one loop, so they run concurrently. The first to settle — fulfilled or rejected — calls `resolve` or `reject` on the outer promise. A promise can only settle once, so every later settlement is a silent no-op. That is exactly race semantics: the result (value *or* error) comes from the first promise to finish, not the first to *fulfil*.

## Complexity
Time approximately the first promise to settle. Space O(1) beyond the handlers.
