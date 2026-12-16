Implement `validPalindrome(s)` returning `true` if `s` can be made a palindrome by deleting **at most one** character.

```js
validPalindrome('aba')  // true  (already a palindrome)
validPalindrome('abca') // true  (delete 'c' -> 'aba')
validPalindrome('abc')  // false
```

> Close in from both ends. On the first mismatch, try skipping the left char OR the right char and test whether either remainder is a palindrome.
