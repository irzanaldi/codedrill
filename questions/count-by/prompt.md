Implement `countBy(arr, fn)` that returns an object mapping each key produced by `fn(item)` to **how many** items produced it.

```js
countBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'))
// { odd: 2, even: 2 }

countBy(['a', 'bb', 'cc'], (s) => s.length)
// { 1: 1, 2: 2 }
```

An empty array returns an empty object.
