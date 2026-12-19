For each element in `nums`, find the **next greater element** — the first element to its right that is strictly larger. If none exists, use `-1`. Return the array of answers.

```js
nextGreater([2, 1, 2, 4, 3]) // [4, 2, 4, -1, -1]
nextGreater([1, 2, 3])       // [2, 3, -1]
nextGreater([3, 2, 1])       // [-1, -1, -1]
```

> Monotonic stack of **indices** with values decreasing down the stack. For each element, pop every index whose value is smaller than the current one and set its answer to the current value; then push the current index. Anything still on the stack at the end has no greater element → stays `-1`.
