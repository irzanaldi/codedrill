## Approach
Record the timestamp of the last invocation; run `fn` only when at least `wait` ms have elapsed since then — a leading-edge throttle with no scheduled timer.

## Why it works
`last` starts at `-Infinity`, so the very first call always satisfies `now - last >= wait` and fires immediately. After firing, `last = now` blocks any call that arrives inside the window. Once `wait` ms pass, the next call's gap clears the threshold and fires again. Because it compares timestamps rather than scheduling a `setTimeout`, there is no trailing call. The fake clock drives `Date.now()`, so `clock.tick(ms)` advances the comparison.

## Steps
1. `now = Date.now()`.
2. If `now - last >= wait`: set `last = now`, call `fn.apply(this, args)`.
3. Otherwise ignore the call.

Trace (wait 100): `log()` at 0 fires (`last = 0`); `log()` at 50 → `50 < 100` ignored; `log()` at 100 → `100 >= 100` fires.

## Complexity
Time O(1) per call. Space O(1).
