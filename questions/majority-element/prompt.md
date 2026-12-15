Implement `majorityElement(nums)` that returns the element appearing **more than ⌊n/2⌋ times**. You may assume one always exists.

```js
majorityElement([3, 2, 3])             // 3
majorityElement([2, 2, 1, 1, 1, 2, 2]) // 2
```

> Boyer–Moore voting: keep a candidate and a counter — O(n) time, O(1) space.
