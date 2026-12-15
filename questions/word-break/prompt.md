Implement `wordBreak(s, wordDict)` returning `true` if `s` can be segmented into a space-separated sequence of one or more dictionary words. Words may be reused.

```js
wordBreak('leetcode', ['leet', 'code'])                     // true
wordBreak('applepenapple', ['apple', 'pen'])                // true
wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']) // false
```

> `dp[i]` = can the first `i` characters be segmented. `dp[i]` is true if some `dp[j]` is true and `s[j..i]` is a word.
