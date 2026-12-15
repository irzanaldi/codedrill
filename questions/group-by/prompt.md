Implement `groupBy(arr, fn)`.

Return an object that groups the items of `arr` by the key returned by `fn(item)`. Each value is an array of the items that produced that key, in their original order.

```js
groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'))
// { odd: [1, 3], even: [2, 4] }

groupBy(['a', 'bb', 'cc'], (s) => s.length)
// { 1: ['a'], 2: ['bb', 'cc'] }
```

An empty array returns an empty object.
