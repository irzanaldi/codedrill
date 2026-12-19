## Approach
Walk both strings together, maintaining two maps so the correspondence is a true bijection: `mapST` from each `s` character to its `t` character, and `mapTS` the other way.

## Why it works
"Isomorphic" requires the mapping to be consistent in **both** directions. A single map `s -> t` catches the case where one `s` letter would need two different `t` letters (`'foo'` → `'bar'` fails because `o` can't be both `a` and `r`). But it misses the reverse collapse: `'badc'` → `'baba'` would map `d -> b` even though `b -> b` already claims the target `b`. The second map `t -> s` rejects that. At each index, the pair is valid only if both letters are brand new (record the pair) or both maps already agree with this exact pair. Any disagreement means no consistent bijection exists. Equal lengths are required up front.

## Steps
1. If lengths differ, return `false`.
2. For each index, read `a = s[i]`, `b = t[i]`.
3. If both `a` and `b` are unseen, store `mapST[a] = b` and `mapTS[b] = a`.
4. Otherwise, if `mapST[a] !== b` or `mapTS[b] !== a`, return `false`.
5. Survive the whole scan → return `true`.

## Complexity
Time O(n). Space O(k) where k is the alphabet size.
