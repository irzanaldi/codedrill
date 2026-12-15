## Approach
Create a fresh object with the same keys, setting each one to `fn(value, key)`.

## Why it works
Iterating `Object.keys(obj)` and writing to a new `out` leaves the input untouched. Passing both the value and the `key` to `fn` matches the required signature, so transforms that depend on the key still work. Keys are preserved exactly; only the values change.

## Complexity
Time O(n) — one `fn` call per key. Space O(n) for the new object.
