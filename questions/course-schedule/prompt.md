There are `numCourses` courses labeled `0` to `numCourses - 1`. `prerequisites[i] = [course, pre]` means you must take `pre` before `course`. Return `true` if you can finish all courses, `false` otherwise.

You can finish iff the prerequisite graph has **no cycle**.

```js
canFinish(2, [[1, 0]])         // true  (take 0, then 1)
canFinish(2, [[1, 0], [0, 1]]) // false (0 and 1 depend on each other)
canFinish(1, [])               // true
```

> Build a directed graph `pre -> course` and track each course's in-degree (how many prerequisites it still needs). Repeatedly take courses with in-degree 0 (a queue), and decrement their dependents. If you manage to take all `numCourses`, there's no cycle. This is Kahn's topological sort.
