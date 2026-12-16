A number is "happy" if repeatedly replacing it with the sum of the squares of its digits eventually reaches `1`. If it loops forever without reaching `1`, it is not happy. Implement `isHappy(n)`.

```js
isHappy(19) // true  (1+81=82 -> 68 -> 100 -> 1)
isHappy(2)  // false (falls into a cycle)
isHappy(1)  // true
```

> Track the numbers you've seen in a `Set`. Reaching a repeat means you're in a cycle and will never hit 1.
