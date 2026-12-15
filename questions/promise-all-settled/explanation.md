## Approach
Map each input to a promise that **never rejects** — it converts both outcomes into a descriptor object — then delegate to `Promise.all`.

## Why it works
Each mapped promise attaches two `.then` handlers: fulfillment becomes `{ status: 'fulfilled', value }`, rejection becomes `{ status: 'rejected', reason }`. Because the rejection is caught and turned into a *fulfilled* value, `Promise.all` never sees a rejection, so it never short-circuits and instead waits for every promise to settle. `Promise.all` also preserves input order, which carries through to the descriptors. All promises run concurrently.

## Complexity
Time approximately the slowest input, since the promises overlap. Space O(n) for the descriptor array.
