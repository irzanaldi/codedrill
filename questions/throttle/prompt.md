Implement `throttle(fn, wait)`.

Return a throttled version of `fn` that invokes `fn` at most once per `wait` milliseconds.

Rules:

- **Leading edge:** the first call invokes `fn` immediately.
- Calls that happen within `wait` ms of the last invocation are ignored.
- Once `wait` ms have elapsed since the last invocation, the next call invokes `fn` again.
- `this` and all arguments must be forwarded to `fn`.

```js
const log = throttle(() => console.log('hi'), 100)
log() // -> logs "hi" immediately
log() // ignored (within 100ms)
// ...100ms later...
log() // -> logs "hi" again
```

> Tests use a fake clock. Advance time inside a test with `clock.tick(ms)` instead of real timers.
