## Approach
Scan the string with a stack: push every opening bracket, and for every closing bracket pop the top and confirm it is the matching opener. The string is valid only if the stack ends empty.

## Why it works
A stack enforces last-opened-first-closed (LIFO) nesting, which is exactly how brackets must close. The `close` map gives each closer its required opener; if `stack.pop()` is not that opener — wrong type, wrong order, or nothing to pop (`undefined`) — the string is invalid. A non-empty stack at the end means some openers were never closed.

## Steps
1. Keep a `stack` and a `close` map from each closer to its matching opener.
2. On an opener, push it; on a closer, check `stack.pop() === close[ch]` and return `false` on a mismatch.
3. After the scan, return `stack.length === 0`.
4. Trace `'([)]'`: push `(`, push `[`, then `)` pops `[` which `!== (` → `false`.

## Complexity
Time O(n) — one pass with O(1) stack operations. Space O(n) for the stack in the worst case (all openers).
