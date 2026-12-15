Implement `countWords(str)` that returns the number of words in a string.

Words are separated by whitespace (spaces, tabs, newlines).

Watch the edges:

- **A leading space does not create a word.** `" hello"` has **1** word, not 2.
- Trailing whitespace is ignored too.
- Any run of whitespace between words counts as a single separator — `"a    b"` is **2** words.
- A string that is empty or only whitespace has **0** words.

```js
countWords('hello world')   // 2
countWords(' hello world')  // 2  (leading space ignored)
countWords('   ')           // 0
```

> The naive `str.split(' ').length` is wrong: `" hello".split(' ')` is `['', 'hello']` — length 2.
