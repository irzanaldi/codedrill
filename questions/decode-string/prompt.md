Implement `decodeString(s)` for the encoding `k[encoded]`, meaning the bracketed part repeats `k` times. Brackets can nest.

```js
decodeString('3[a]2[bc]')  // 'aaabcbc'
decodeString('3[a2[c]]')   // 'accaccacc'
decodeString('2[abc]3[cd]ef') // 'abcabccdcdcdef'
```

> Use two stacks (counts and partial strings). On `]`, pop and repeat. The number can be multiple digits.
