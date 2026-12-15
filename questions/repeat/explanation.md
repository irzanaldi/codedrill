## Approach
Start with an empty string and append `str` to it `n` times in a simple loop.

## Why it works
Concatenating `str` once per iteration for `n` iterations yields `str` repeated exactly `n` times. When `n` is `0` the loop body never runs, so the result stays `''` — matching the required edge case without any special handling.

## Complexity
Time O(n·m) and Space O(n·m), where m is the length of `str` — the output holds `n` copies of it.
