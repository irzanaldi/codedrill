## Approach
The Dutch national flag partition. Three pointers carve the array into four regions: `[0, lo)` all `0`s, `[lo, mid)` all `1`s, `[mid, hi]` unexamined, and `(hi, end)` all `2`s.

## Why it works
`mid` scans the unexamined middle. When it sees a `0`, that value belongs in the `0` region, so swap it with the element at `lo` and grow both boundaries — the value swapped up from `lo` is guaranteed to be a `1` (anything in `[lo, mid)` is a `1`), so `mid` can safely advance. When it sees a `2`, swap it to the `2` region at `hi` and shrink `hi`; crucially you do **not** advance `mid`, because the value that just came from `hi` is unexamined and must be inspected next. A `1` is already in place, so just advance `mid`. The loop ends when `mid` passes `hi`, meaning the unexamined region is empty and all three colors are grouped — in a single pass.

## Steps
1. `lo = 0`, `mid = 0`, `hi = nums.length - 1`.
2. While `mid <= hi`:
   - `nums[mid] === 0`: swap `lo`/`mid`, then `lo++`, `mid++`.
   - `nums[mid] === 2`: swap `mid`/`hi`, then `hi--` (leave `mid`).
   - else (`1`): `mid++`.
3. Return the array.

## Complexity
Time O(n), one pass. Space O(1), in place.
