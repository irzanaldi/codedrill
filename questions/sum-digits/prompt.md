Implement `sumDigits(n)` that returns the sum of the digits of a non-negative integer.

```js
sumDigits(1234) // 10
sumDigits(0)    // 0
sumDigits(9)    // 9
```

> Peel off the last digit with `n % 10`, then drop it with `Math.floor(n / 10)`.
