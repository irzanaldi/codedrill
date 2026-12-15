function retry(fn, attempts) {
  return Promise.resolve()
    .then(fn)
    .catch((err) => {
      if (attempts <= 1) throw err
      return retry(fn, attempts - 1)
    })
}
