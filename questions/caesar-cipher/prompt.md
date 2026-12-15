Implement `caesar(str, shift)` that shifts every letter by `shift` positions in the alphabet, wrapping around (`z` + 1 → `a`).

- Preserve case.
- Leave non-letters unchanged.
- `shift` can be negative or larger than 26.

```js
caesar('abc', 1)           // 'bcd'
caesar('xyz', 3)           // 'abc'
caesar('Hello, World!', 13) // 'Uryyb, Jbeyq!'
```
