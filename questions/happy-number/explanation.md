## Approach
Repeatedly replace `n` with the sum of the squares of its digits. Keep a `Set` of numbers already seen; stop when you reach `1` (happy) or revisit a number (cycle → not happy).

## Why it works
The digit-square-sum process is deterministic, so once a value repeats, it will repeat forever — an infinite loop that never contains `1`. Recording every value in `seen` lets you detect that repeat and bail out. If instead the process reaches `1`, the number is happy. (The values stay bounded, so the loop always terminates one way or the other.)

## Steps
1. Loop while `n !== 1` and `n` is not in `seen`.
2. Add `n` to `seen`, then compute the sum of `d * d` for each digit via `n % 10` / `Math.floor(n / 10)`.
3. Set `n` to that sum.
4. Return `n === 1`.

## Complexity
Time O(k log n) where `k` is the steps before terminating (bounded). Space O(k) for the `Set`.
