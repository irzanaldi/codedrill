Implement `addBinary(a, b)` where `a` and `b` are binary strings. Return their sum as a binary string.

```js
addBinary('11', '1')      // '100'
addBinary('1010', '1011') // '10101'
addBinary('0', '0')       // '0'
```

> Add column by column from the right, tracking a carry — exactly like grade-school addition, but base 2. Avoid `parseInt`-to-number so huge inputs don't overflow.
