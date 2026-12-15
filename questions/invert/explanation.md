## Approach
Build a new object and, for every entry, write `out[value] = key` — the original value becomes the key and the original key becomes the value.

## Why it works
`Object.keys` yields keys in insertion order, so when two keys share the same value the later assignment overwrites the earlier one, giving the "last one wins" behaviour (object keys must be unique). Values are coerced to strings when used as property names, which is exactly how object keys already behave.

## Complexity
Time O(n), Space O(n) for the n entries.
