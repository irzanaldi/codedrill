## Approach
Greedily append the largest Roman symbol that still fits and subtract its value from `num`, scanning down a value→symbol table that already includes the subtractive forms (`CM`, `CD`, `XC`, `XL`, `IX`, `IV`).

## Why it works
Listing the subtractive pairs as ordinary entries lets plain greedy subtraction stay correct — 900 is emitted directly as `CM` instead of an illegal `DCD`. Since the table is sorted in descending value, always taking the biggest entry that fits produces the canonical, shortest numeral.

## Steps
1. For each `[value, symbol]` from largest to smallest:
2. While `num >= value`, append `symbol` and do `num -= value`.
3. Return the built string. Trace `1994`: `M` (→994), `CM` (→94), `XC` (→4), `IV` (→0) = `'MCMXCIV'`.

## Complexity
Time O(1) — the table has a fixed 13 entries and `num` is bounded by 3999. Space O(1).
