## Approach
Kahn's algorithm — a BFS topological sort. Model courses as a directed graph and repeatedly remove courses that have no remaining prerequisites.

## Why it works
Each edge `pre -> course` means `course` can't start until `pre` is done. A course's **in-degree** is the number of prerequisites still outstanding. A course with in-degree 0 is takeable right now, so you enqueue it; taking it "removes" it and its outgoing edges, which decrements its dependents' in-degrees, possibly unlocking them. If the graph is acyclic, this peeling eventually processes every node, because a DAG always has at least one in-degree-0 node until it's empty. If a cycle exists, the courses in that cycle each permanently wait on another, so none ever reach in-degree 0 — they're never processed, and the processed count `done` falls short of `numCourses`. Comparing `done === numCourses` is therefore an exact cycle test.

## Steps
1. Build adjacency lists `pre -> course` and an `indegree` array.
2. Enqueue all courses with in-degree 0.
3. While the queue is non-empty: pop a course, increment `done`, and for each dependent decrement its in-degree, enqueueing it if it hits 0.
4. Return `done === numCourses`.

## Complexity
Time O(V + E) — every course and edge handled once. Space O(V + E) for the graph and queue.
