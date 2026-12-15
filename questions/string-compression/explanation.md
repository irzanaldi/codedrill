## Approach
Run-length encoding with a two-pointer scan: for each run, an inner loop counts how many times the current character repeats, then emit that character followed by the count.

## Why it works
`i` always sits at the first character of a new run. The inner `while` extends `count` as long as `str[i + count] === str[i]`, so it measures the full run length before anything is emitted. Advancing `i += count` jumps straight to the next distinct run, so every character is processed once and a count is always written — even when it is `1`.

## Steps
1. Set `i = 0` and `out = ''`.
2. At each `i`, start `count = 1` and grow it while the next character equals `str[i]`.
3. Append `str[i] + count` to `out`, then set `i += count`.
4. Trace `'aaabbc'`: run `aaa` → `a3`, run `bb` → `b2`, run `c` → `c1` ⇒ `'a3b2c1'`.

## Complexity
Time O(n) — the two pointers together advance through the string once. Space O(n) for the output string.
