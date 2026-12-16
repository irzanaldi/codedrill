## Approach
Greedy: sweep left to right tracking `reach`, the farthest index reachable so far. If the current index ever exceeds `reach`, there's a gap you can't cross.

## Why it works
`reach` is the best you can do using everything seen up to now. Standing on index `i` is possible only if `i <= reach`. When it is, `nums[i]` might extend your range, so update `reach = max(reach, i + nums[i])`. If `i > reach`, no earlier jump could land on or past `i`, so the end is unreachable. Surviving the whole loop means the last index was always within reach.

## Steps
1. Start `reach = 0`.
2. For each `i`: if `i > reach`, return `false`.
3. Otherwise `reach = max(reach, i + nums[i])`.
4. Finish the loop → return `true`.

## Complexity
Time O(n) — one pass. Space O(1).
