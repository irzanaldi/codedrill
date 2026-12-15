Implement `debounce(fn, wait)`.

Return a debounced version of `fn`. It delays calling `fn` until `wait` milliseconds have passed since the **last** invocation. Every new call resets the timer — only the final call in a burst actually fires.

- `this` and all arguments are forwarded to `fn`.
- Only the most recent call's arguments are used.

```js
const save = debounce(() => console.log('saved'), 100)
save(); save(); save() // only one "saved", 100ms after the last call
```

> Tests use a fake clock. Advance time with `clock.tick(ms)` instead of real timers.
