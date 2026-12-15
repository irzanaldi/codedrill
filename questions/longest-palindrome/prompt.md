Implement `longestPalindrome(s)` returning the longest substring of `s` that reads the same forwards and backwards. If several share the max length, return the one that starts earliest.

```js
longestPalindrome('babad') // 'bab'
longestPalindrome('cbbd')  // 'bb'
longestPalindrome('a')     // 'a'
```

> Expand around each center — both single characters (odd length) and gaps between characters (even length).
