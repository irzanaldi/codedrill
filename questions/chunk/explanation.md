## Approach
Walk the array in strides of `size`, copying out each group with `arr.slice`.

## Why it works
`arr.slice(i, i + size)` returns a fresh array of up to `size` elements and clamps automatically at the end, so the final group naturally holds the remainder — no special case needed. Advancing `i` by `size` keeps the groups contiguous and non-overlapping, and `slice` never mutates the input.

## Steps
1. Guard the invalid case: if `size < 1`, return `[]`.
2. Loop `i = 0, size, 2*size, …` while `i < arr.length`.
3. Push `arr.slice(i, i + size)` onto the output.

## Complexity
Time O(n) — each element is copied once. Space O(n) for the output.
