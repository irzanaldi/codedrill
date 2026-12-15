Implement `partition(arr, predicate)` that splits an array into two groups: `[pass, fail]`. Elements where `predicate(x)` is truthy go in the first array, the rest in the second. Preserve order.

```js
partition([1, 2, 3, 4], (n) => n % 2 === 0) // [[2, 4], [1, 3]]
partition([], (n) => n > 0)                  // [[], []]
```
