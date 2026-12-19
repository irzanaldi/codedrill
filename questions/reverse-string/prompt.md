Implement `reverseString(chars)` where `chars` is an array of single-character strings. Reverse it **in place** and return the same array.

```js
reverseString(['h', 'e', 'l', 'l', 'o']) // ['o', 'l', 'l', 'e', 'h']
reverseString(['a', 'b'])                 // ['b', 'a']
reverseString(['x'])                      // ['x']
```

> Use two indices, one at each end. Swap them, then step both toward the middle. Stop when they meet. No extra array needed — that's what "in place" means.
