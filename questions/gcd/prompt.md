Implement `gcd(a, b)` that returns the greatest common divisor of two non-negative integers.

```js
gcd(12, 8)  // 4
gcd(17, 5)  // 1
gcd(100, 10) // 10
```

> Euclid's algorithm: `gcd(a, b) = gcd(b, a % b)`, until `b` is 0.
