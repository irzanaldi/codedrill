## Approach
Evaluate with a stack of operands. Numbers get pushed; each operator consumes the top two values and pushes its result.

## Why it works
Reverse Polish Notation needs no parentheses because operator position already encodes evaluation order: by the time an operator appears, both of its operands are the two most recently produced values — exactly what sits on top of the stack. Popping them, applying the operator, and pushing the result reduces the expression one operation at a time, and that reduced value becomes an operand for whatever comes next. Operand order matters for the non-commutative `-` and `/`: the first pop is the **right** operand and the second pop is the **left**, so `['13','5','/']` computes `13 / 5`, not `5 / 13`. Division truncates toward zero via `Math.trunc` (so `-7 / 2` → `-3`, not `-4`). A well-formed expression leaves exactly one value on the stack at the end — the answer.

## Steps
1. Empty `stack`; map operator symbols to functions.
2. For each token: if it's an operator, pop `b` (right) then `a` (left), push `op(a, b)`; otherwise push `Number(token)`.
3. Return the single remaining value.

## Complexity
Time O(n) — one pass over the tokens. Space O(n) for the stack.
