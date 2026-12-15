Implement `firstUniqChar(str)` that returns the **index** of the first character that appears exactly once. Return `-1` if there is none.

```js
firstUniqChar('leetcode')     // 0  ('l')
firstUniqChar('loveleetcode') // 2  ('v')
firstUniqChar('aabb')         // -1
```

> One pass to count characters, a second pass to find the first with count 1 — O(n).
