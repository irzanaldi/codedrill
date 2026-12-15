## Approach
Walk every argument and, based on its type, push class tokens into an array, recursing into nested arrays; finally `join(' ')`.

## Why it works
`if (!arg) continue` drops every falsy value (`false`, `null`, `undefined`, `0`, `''`) in one check. Each remaining type is handled distinctly: strings/numbers become tokens directly, objects contribute only keys whose value is truthy, and arrays are flattened by recursively calling `classNames(...arg)`. Because tokens are appended in traversal order, the output preserves the order they appear.

## Steps
1. For each `arg`, skip it if falsy.
2. String/number → `out.push(String(arg))`.
3. Array → recurse `classNames(...arg)`; push the result if non-empty.
4. Object → push each `key` where `arg[key]` is truthy.
5. Return `out.join(' ')`.

## Complexity
Time O(n) where n is the total number of tokens/keys across the nested structure. Space O(n).
