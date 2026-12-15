Implement `isPowerOfTwo(n)` that returns `true` if `n` is a power of two (1, 2, 4, 8, ...), and `false` otherwise.

```js
isPowerOfTwo(16) // true
isPowerOfTwo(1)  // true
isPowerOfTwo(0)  // false
isPowerOfTwo(6)  // false
```

> A power of two has exactly one set bit, so `n & (n - 1)` clears it to zero. Watch out for `n <= 0`.
