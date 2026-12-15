## Approach
Build a `Set` from `nums` and check whether it lost any elements.

## Why it works
A `Set` keeps only distinct values, so `new Set(nums).size` is the count of unique elements. If that is smaller than `nums.length`, at least one value must have collapsed into an existing one — meaning a duplicate existed. Equal sizes mean every element was unique.

## Complexity
Time O(n) — building the set visits each element once. Space O(n) for the set.
