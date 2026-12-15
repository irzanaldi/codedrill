Implement `compress(str)` using run-length encoding: replace each run of a repeated character with the character followed by the run length.

```js
compress('aaabbc')      // 'a3b2c1'
compress('abc')         // 'a1b1c1'
compress('aabcccccaaa') // 'a2b1c5a3'
compress('')            // ''
```

Process consecutive runs left to right; always emit the count, even when it is 1.
