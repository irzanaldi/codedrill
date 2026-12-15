## Approach
Scan the string once using two stacks — one for repeat counts, one for the text built before each `[` — so every `]` can repeat the current segment and reattach it to its enclosing string.

## Why it works
Brackets nest in last-opened-first-closed order, which is exactly a stack. `curr` always holds the string being built at the current depth. Opening a bracket pushes the pending count and the outer string, then starts fresh; closing one pops them and does `prev + curr.repeat(repeat)`, splicing the finished inner block back into its parent.

## Steps
1. Digit: extend the multi-digit number with `num = num * 10 + d`.
2. `[`: push `num` and `curr`, then reset both.
3. `]`: pop `repeat` and `prev`; set `curr = prev + curr.repeat(repeat)`.
4. Any other char: append to `curr`.

Trace `3[a2[c]]`: inner `]` → `prev='a'` + `'c'`×2 = `'acc'`; outer `]` → `prev=''` + `'acc'`×3 = `'accaccacc'`.

## Complexity
Time O(N), Space O(N), where N is the length of the decoded output.
