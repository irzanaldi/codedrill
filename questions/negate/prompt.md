Implement `negate(fn)` that returns a new predicate returning the opposite boolean of `fn` for the same arguments.

```js
const isEven = (n) => n % 2 === 0
negate(isEven)(3) // true
negate(isEven)(4) // false

[1, 2, 3, 4].filter(negate(isEven)) // [1, 3]
```
