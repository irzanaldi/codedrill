Two strings are **isomorphic** if the characters in `s` can be replaced to get `t`, with a consistent one-to-one mapping (no two characters map to the same character, and each character maps to exactly one).

Implement `isIsomorphic(s, t)` returning a boolean.

```js
isIsomorphic('egg', 'add')     // true  (e->a, g->d)
isIsomorphic('foo', 'bar')     // false (o would map to both a and r)
isIsomorphic('paper', 'title') // true
```

> Keep two maps: `s`-char to `t`-char and `t`-char to `s`-char. At each position, a character is fine only if it's unseen in both maps, or already maps exactly the way this pair requires. The second map is what rejects two letters collapsing onto one.
