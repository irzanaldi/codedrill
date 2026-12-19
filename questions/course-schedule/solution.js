function canFinish(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => [])
  const indegree = new Array(numCourses).fill(0)
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course)
    indegree[course]++
  }
  const queue = []
  for (let i = 0; i < numCourses; i++) {
    if (indegree[i] === 0) queue.push(i)
  }
  let done = 0
  while (queue.length > 0) {
    const node = queue.shift()
    done++
    for (const next of adj[node]) {
      indegree[next]--
      if (indegree[next] === 0) queue.push(next)
    }
  }
  return done === numCourses
}
