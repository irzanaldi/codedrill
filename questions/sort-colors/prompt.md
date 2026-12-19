Given an array `nums` containing only `0`, `1`, and `2` (think red, white, blue), sort it **in place** so all `0`s come first, then `1`s, then `2`s. Return the same array. Do it in one pass, without counting-then-overwriting.

```js
sortColors([2, 0, 2, 1, 1, 0]) // [0, 0, 1, 1, 2, 2]
sortColors([2, 0, 1])          // [0, 1, 2]
sortColors([0])                // [0]
```

> The Dutch national flag algorithm. Keep three pointers: `lo` (next slot for a 0), `hi` (next slot for a 2), and `mid` scanning. On a 0 swap down and advance both `lo`/`mid`; on a 2 swap up and shrink `hi` (don't advance `mid` — the swapped-in value is unexamined); on a 1 just advance `mid`.
