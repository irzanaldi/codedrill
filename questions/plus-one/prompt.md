An array of single digits represents a non-negative integer, most-significant digit first. Implement `plusOne(digits)` that adds one and returns the resulting digit array.

```js
plusOne([1, 2, 3]) // [1, 2, 4]
plusOne([1, 2, 9]) // [1, 3, 0]
plusOne([9, 9])    // [1, 0, 0]
```

> Walk from the last digit. A digit below 9 just increments and you're done; a 9 becomes 0 and carries left. If everything carried, prepend a 1.
