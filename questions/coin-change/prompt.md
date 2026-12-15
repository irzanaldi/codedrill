Given coin denominations and a target `amount`, implement `coinChange(coins, amount)` returning the **fewest** coins that sum to `amount`, or `-1` if it's impossible. You have unlimited coins of each kind.

```js
coinChange([1, 2, 5], 11) // 3   (5 + 5 + 1)
coinChange([2], 3)        // -1
coinChange([1], 0)        // 0
```

> Greedy fails (try coins `[1,3,4]`, amount 6). Build up `dp[a]` = fewest coins for amount `a`.
