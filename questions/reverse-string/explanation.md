## Approach
Two pointers converging from the ends. Swap the characters they point at, then move both inward until they cross.

## Why it works
Reversing an array means the element at index `i` must end up at index `length - 1 - i`. Swapping the outermost pair fixes both of those positions at once, so after one swap you can ignore them and reverse the shorter inner slice — the same problem on `[lo+1 .. hi-1]`. Stopping when `lo >= hi` means every pair has been swapped (and the middle element of an odd-length array is already in place). Because you mutate the array you were given, no extra storage is used.

## Steps
1. `lo = 0`, `hi = chars.length - 1`.
2. While `lo < hi`: swap `chars[lo]` and `chars[hi]`, then `lo++` and `hi--`.
3. Return the same array.

## Complexity
Time O(n). Space O(1) — in place.
