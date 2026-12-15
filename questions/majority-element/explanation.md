## Approach
Boyer–Moore majority vote: keep a `candidate` and a `count`; the count rises on a match and falls otherwise, adopting a new candidate whenever it hits `0`.

## Why it works
Picture pairing each majority element with one different element so the two cancel. Because the majority appears more than `n/2` times, it can never be fully cancelled and must survive as the final `candidate`. Every time `count` reaches `0`, the elements seen so far cancel exactly, so the true majority is still the majority of the untouched remainder.

## Steps
1. `count = 0`, `candidate` undefined.
2. For each `n`: if `count === 0`, set `candidate = n`; then `count += n === candidate ? 1 : -1`.
3. Return `candidate`.

Trace `[2,2,1,1,1,2,2]`: two `2`s → `count=2`; three `1`s drive count to `1`, `0`, then flip the candidate to `1` (`count=1`); next `2` → `count=0`; last `2` resets the candidate to `2`. Returns `2`.

## Complexity
Time O(n), Space O(1).
