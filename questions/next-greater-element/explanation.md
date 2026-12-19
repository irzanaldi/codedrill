## Approach
A monotonic decreasing stack of indices still searching for a larger value to their right.

## Why it works
Scan left to right, holding on the stack the indices of elements that haven't yet found a greater element. The stack's values decrease from bottom to top: a new index is only pushed after everything smaller than it has been popped. When the current element `nums[i]` is larger than the value at the top index, `nums[i]` is that index's *first* greater element to the right — so record it and pop. You keep popping because one tall element can resolve a whole run of smaller elements queued behind it. Whatever remains on the stack at the end never encountered anything larger, so those positions keep their initial `-1`. Using indices (not values) lets you write the answer into the right slot. Each index is pushed and popped at most once, so the algorithm is linear despite the nested loop.

## Steps
1. `result` filled with `-1`; empty `stack`.
2. For each `i`: while the top index's value is `< nums[i]`, pop it and set `result[popped] = nums[i]`.
3. Push `i`.
4. Return `result`.

## Complexity
Time O(n) — each index pushed and popped once. Space O(n).
