Implement `subsets(nums)` returning all possible subsets (the power set) of an array of **distinct** integers.

Build them in this exact order: start from `[[]]`, and for each number append it to copies of every subset seen so far.

```js
subsets([1, 2, 3])
// [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
subsets([]) // [[]]
```
