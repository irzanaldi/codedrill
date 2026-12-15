## Approach
Capture the `preset` arguments in a closure and, when the returned function is called, prepend them to the new arguments before invoking `fn`.

## Why it works
The `...preset` rest-parameter stores the pre-filled arguments inside the closure. At call time, `[...preset, ...rest]` spreads them in the correct order — presets first, then the caller's remaining args — matching `fn`'s parameter positions. `fn.apply(this, ...)` forwards the receiver. It is effectively `bind` without rebinding `this`.

## Complexity
Time O(k) to merge the k arguments per call. Space O(k).
