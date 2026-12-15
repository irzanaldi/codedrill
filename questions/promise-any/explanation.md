## Approach
The mirror image of `all`: resolve on the first promise that *fulfills*, and only reject — with all the reasons, in order — once *every* promise has rejected.

## Why it works
Every promise is subscribed concurrently with `resolve` as its success handler, so the first fulfillment settles the outer promise and later settlements are ignored. On rejection, the reason is stored at its index and `remaining` is decremented; the outer promise rejects only when `remaining` hits zero, meaning no fulfillment ever arrived. Indexing `errors[i]` keeps the reasons in input order. An empty input rejects with `[]`.

## Steps
1. `remaining = n`; if empty, reject `[]`.
2. On the first fulfill of any promise → `resolve(value)`, done.
3. On each reject → record `errors[i]`, decrement; when all have rejected, `reject(errors)`.

## Complexity
Time approximately the first success, or the slowest input if all fail (concurrent). Space O(n) for the errors.
