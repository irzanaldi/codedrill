Implement `truncate(str, n)`. If `str` is longer than `n` characters, cut it to the first `n` characters and append `"..."`. Otherwise return it unchanged.

```js
truncate('hello world', 5) // 'hello...'
truncate('hi', 5)          // 'hi'
truncate('exact', 5)       // 'exact'  (length 5, not longer than 5)
```
