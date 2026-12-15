function series(tasks) {
  const results = []
  return tasks
    .reduce(
      (chain, task) =>
        chain.then(() => Promise.resolve(task()).then((r) => { results.push(r) })),
      Promise.resolve(),
    )
    .then(() => results)
}
