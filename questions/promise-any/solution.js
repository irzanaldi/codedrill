function any(promises) {
  return new Promise((resolve, reject) => {
    const errors = []
    let remaining = promises.length
    if (remaining === 0) return reject([])
    promises.forEach((p, i) => {
      Promise.resolve(p).then(resolve, (err) => {
        errors[i] = err
        remaining -= 1
        if (remaining === 0) reject(errors)
      })
    })
  })
}
