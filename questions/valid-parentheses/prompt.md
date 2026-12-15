Implement `isValid(s)` that returns `true` if a string of brackets `()[]{}` is **balanced**.

A string is valid when every opening bracket is closed by the matching type, in the correct order.

```js
isValid('()[]{}') // true
isValid('(]')     // false
isValid('([)]')   // false
isValid('{[]}')   // true
```

> A stack is the classic approach: push openers, and on a closer check it matches the top.
