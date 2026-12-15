You climb a staircase of `n` steps, taking either 1 or 2 steps at a time. Implement `climbStairs(n)` returning how many distinct ways you can reach the top.

```js
climbStairs(2) // 2   (1+1, 2)
climbStairs(3) // 3   (1+1+1, 1+2, 2+1)
climbStairs(5) // 8
```

> Ways(n) = Ways(n-1) + Ways(n-2) — it's Fibonacci. Track just the last two values for O(1) space.
