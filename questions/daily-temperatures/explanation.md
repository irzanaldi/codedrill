## Approach
A monotonic stack of indices waiting for a warmer day. The stack's temperatures always decrease from bottom to top.

## Why it works
As you scan left to right, a day's answer is settled the moment you meet the first later day that's warmer. So you hold "unanswered" days on a stack. When today's temperature exceeds the temperature at the stack's top index, today **is** that day's first warmer day — pop it and record the gap `i - prevIndex`. You keep popping because today might resolve several colder days stacked up behind a plateau. Everything left on the stack is still colder-or-equal and genuinely waiting, so today gets pushed too. The stack stays decreasing because you only ever push after clearing anything smaller. Days never resolved stay at their initial `0`. Each index is pushed once and popped at most once, so despite the inner `while`, the total work is linear.

## Steps
1. `result` filled with `0`; empty `stack`.
2. For each day `i`: while the stack's top day is colder than `temperatures[i]`, pop it and set `result[popped] = i - popped`.
3. Push `i`.
4. Return `result`.

## Complexity
Time O(n) — each index pushed and popped once. Space O(n) for the stack and output.
