Evaluate an arithmetic expression in Reverse Polish Notation (operator comes after its operands). Tokens are an array of strings: integers, or one of `'+'`, `'-'`, `'*'`, `'/'`. Division truncates toward zero. Return the integer result.

```js
evalRPN(['2', '1', '+', '3', '*'])   // 9   -> (2 + 1) * 3
evalRPN(['4', '13', '5', '/', '+'])  // 6   -> 4 + (13 / 5 = 2)
evalRPN(['3', '-4', '+'])            // -1
```

> Use a stack. Push numbers. On an operator, pop the top two (the **second** pop is the left operand), apply, and push the result back. The single value left at the end is the answer. Use `Math.trunc` for division so negatives round toward zero.
