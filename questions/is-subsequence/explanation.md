## Approach
Two-pointer greedy scan: walk through `t` while a pointer `i` tracks progress through `s`, advancing `i` whenever the current characters match.

## Why it works
Matching each character of `s` to the earliest available character in `t` is optimal — committing to the earliest match never rules out finishing the rest, since any later valid match would still be reachable afterward. If `i` reaches `s.length`, every character of `s` was found in order; the empty-`s` case passes immediately because `i` already equals `0`.

## Steps
1. Start `i = 0`.
2. For each `ch` in `t`, if `ch === s[i]` advance `i`.
3. Return `i === s.length`.

## Complexity
Time O(n) where `n` is the length of `t`. Space O(1).
