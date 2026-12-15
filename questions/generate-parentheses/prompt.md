Implement `generateParenthesis(n)` returning every combination of `n` pairs of **well-formed** parentheses.

Build them by always trying `(` before `)` so the output order is deterministic.

```js
generateParenthesis(1) // ['()']
generateParenthesis(2) // ['(())', '()()']
generateParenthesis(3) // ['((()))', '(()())', '(())()', '()(())', '()()()']
```

> Backtrack: you may add `(` while fewer than `n` opens are used, and `)` while there are unmatched opens.
