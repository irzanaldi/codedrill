## Approach
Slide a window `[start, i]` across the string while keeping a `Map` of each character's last-seen index. When the current character would repeat inside the window, jump `start` forward so the window stays free of duplicates.

## Why it works
The window always holds a substring with no repeats. On seeing `ch` whose last index is `>= start`, that earlier copy is still inside the window, so the only way to stay valid is to move `start` to one past it (`lastSeen.get(ch) + 1`). A character last seen *before* `start` is already outside the window and must be ignored — which is exactly what the `>= start` check guarantees.

## Steps
1. Keep `start = 0`, `best = 0`, and an empty `lastSeen` map.
2. For each index `i` with `ch = s[i]`, if `lastSeen.has(ch)` and `lastSeen.get(ch) >= start`, set `start = lastSeen.get(ch) + 1`.
3. Record `lastSeen.set(ch, i)` and update `best = Math.max(best, i - start + 1)`.
4. Trace `'abba'`: at the second `b`, `start` jumps to `2`; at the final `a` its old index `0` is `< start`, so it is ignored and `best` stays `2`.

## Complexity
Time O(n) — each index is visited once and map ops are O(1). Space O(min(n, k)) for the map, where k is the alphabet size.
