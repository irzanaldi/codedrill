## Approach
XOR every number together with `reduce`, starting from `0`; the lone unpaired value is the result.

## Why it works
XOR satisfies `a ^ a === 0` and `a ^ 0 === a`, and it is commutative and associative. So every value that appears twice cancels to `0` regardless of their positions, leaving only the single number XOR-ed against the `0` seed.

## Complexity
Time O(n), Space O(1).
