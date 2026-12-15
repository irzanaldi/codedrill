## Approach
Split the array into two groups with `filter` — the non-zero values and the zeros — then concatenate them with the zeros last.

## Why it works
`filter` visits elements left to right and keeps those that pass, so both groups retain their original relative order. Placing the zeros group after the non-zeros pushes every `0` to the end without disturbing the order of the rest.

## Steps
1. `arr.filter((x) => x !== 0)` collects the non-zero values in order.
2. `arr.filter((x) => x === 0)` collects the zeros.
3. Spread both into one array: `[...nonZero, ...zeros]`.

## Complexity
Time O(n) — two linear passes plus the concat. Space O(n) for the new array.
