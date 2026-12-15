## Approach
Iterate the requested `keys` (not `obj`) and copy across only those that actually exist on `obj`.

## Why it works
Looping over `keys` means the result contains only requested names, and the `key in obj` guard drops any that `obj` lacks — so missing keys are silently ignored. Because iteration is driven by `keys`, this is cheap when you want a few properties out of a large object. A new object is returned, so `obj` is untouched.

## Complexity
Time O(k) for k requested keys. Space O(k) for the result.
