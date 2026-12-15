## Approach
Return a closure that captures `context` and the `bound` arguments, then invokes `fn` through `fn.apply` with `this` forced to `context` and the bound args placed before the call-time args.

## Why it works
A normal function's `this` depends on how it is called, so to *fix* it we use `fn.apply(context, ...)`, which explicitly sets the receiver. The `bound` rest-params and the call-time `args` both live in the returned function's closure, so we can merge them in the right order — presets first, then whatever the caller passes later. This mirrors how the real `Function.prototype.bind` partially applies arguments.

## Steps
1. `...bound` captures the pre-filled args in the closure.
2. The returned function collects its own `...args` at call time.
3. Call `fn.apply(context, [...bound, ...args])` — set `this`, concatenate the arguments.

## Complexity
Time O(k) to copy the k combined arguments per call. Space O(k).
