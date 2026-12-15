function all(promises) {
  return new Promise((resolve, reject) => {
    const results = []
    let remaining = promises.length
    if (remaining === 0) return resolve([])
    promises.forEach((p, i) => {
      Promise.resolve(p).then((value) => {
        results[i] = value
        remaining -= 1
        if (remaining === 0) resolve(results)
      }, reject)
    })
  })
}
