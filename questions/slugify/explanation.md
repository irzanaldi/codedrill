## Approach
Chain three transforms: lowercase the string, replace every run of non-alphanumeric characters with a single hyphen, then strip any hyphens left at the start or end.

## Why it works
Lowercasing first means the later `[^a-z0-9]` class keeps the (now lowercase) letters and digits and targets only separators and punctuation. The `+` in `/[^a-z0-9]+/g` collapses a whole run (e.g. `" & "`) into one hyphen instead of several. That can leave a stray hyphen on an edge when the string began or ended with junk, so `/^-+|-+$/g` trims those off.

## Steps
1. `str.toLowerCase()`.
2. `.replace(/[^a-z0-9]+/g, '-')` — each run of non-alphanumerics becomes one `-`.
3. `.replace(/^-+|-+$/g, '')` — drop leading/trailing hyphens. `'Foo & Bar!!'` → `'foo-bar-'` → `'foo-bar'`.

## Complexity
Time O(n), Space O(n) — each regex pass scans the string once and builds a new one.
