A message of digits is encoded with `'A'` → `1`, `'B'` → `2`, …, `'Z'` → `26`. Given a digit string `s`, return how many ways it can be decoded.

```js
numDecodings('12')    // 2  -> "AB" (1 2) or "L" (12)
numDecodings('226')   // 3  -> "BZ", "VF", "BBF"
numDecodings('06')    // 0  -> no valid decoding (leading zero)
numDecodings('11106') // 2
```

> DP over positions. Ways to decode up to index `i` = (ways up to `i-1`, if `s[i]` is a valid single digit `1-9`) + (ways up to `i-2`, if `s[i-1..i]` forms a valid pair `10-26`). A `'0'` can only survive as the second half of `10` or `20`. Track two rolling counts.
