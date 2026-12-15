function compose(...fns) {
  return function (x) {
    return fns.reduceRight((acc, fn) => fn(acc), x)
  }
}
