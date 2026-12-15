Implement `lengthOfLongestSubstring(s)` that returns the length of the longest substring with **no repeating characters**.

```js
lengthOfLongestSubstring('abcabcbb') // 3  ('abc')
lengthOfLongestSubstring('bbbbb')    // 1  ('b')
lengthOfLongestSubstring('pwwkew')   // 3  ('wke')
lengthOfLongestSubstring('')         // 0
```

> A sliding window with a map of last-seen indices solves this in O(n).
