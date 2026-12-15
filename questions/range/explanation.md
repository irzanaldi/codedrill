## Approach
Start a counter at `start`, append it to the result, and step up by `step` each iteration until the counter reaches `end`.

## Why it works
The loop guard `i < end` is exclusive, so `end` itself is never added. If `start >= end` the guard fails on the first check and the empty array is returned as-is. A missing `step` falls back to the default parameter value `1`.

## Complexity
Time O(m), Space O(m), where `m` is the number of values produced.
