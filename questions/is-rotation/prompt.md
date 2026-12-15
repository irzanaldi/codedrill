Implement `isRotation(a, b)` that returns `true` if `b` is a rotation of `a` (same characters, shifted around).

```js
isRotation('abcde', 'cdeab')            // true
isRotation('abc', 'acb')                // false
isRotation('waterbottle', 'erbottlewat') // true
```

> Classic trick: a rotation of `a` is always a substring of `a + a` (when the lengths match).
