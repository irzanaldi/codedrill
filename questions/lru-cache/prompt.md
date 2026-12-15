Implement `createLRU(capacity)` returning a least-recently-used cache with two methods:

- `get(key)` — return the value, or `-1` if absent. A successful get marks the key as most recently used.
- `put(key, value)` — insert/update. If this exceeds `capacity`, evict the **least recently used** key.

```js
const c = createLRU(2)
c.put('a', 1)
c.put('b', 2)
c.get('a')   // 1  (now 'a' is most-recently-used)
c.put('c', 3) // evicts 'b' (least recently used)
c.get('b')   // -1
```

> A `Map` keeps insertion order — delete-then-set moves a key to "most recent".
