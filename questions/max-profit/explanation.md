## Approach
One pass, tracking the lowest price seen so far and the best profit achievable by selling on the current day.

## Why it works
For any day, the most profitable buy is the cheapest price on an earlier day. Keeping `minPrice` as that running minimum makes `price - minPrice` the best profit ending today, and the answer is the largest such value. Because `minPrice` only comes from earlier iterations, the buy always precedes the sell. On a new-low day the `else if` skips the profit check — harmless, since that day's own profit against itself would be `0`.

## Steps
1. `minPrice = Infinity`, `best = 0`.
2. For each `price`: if it's a new low, update `minPrice`; otherwise try `price - minPrice` as a new `best`.
3. Return `best` — it stays `0` when prices only fall.

## Complexity
Time O(n), Space O(1).
