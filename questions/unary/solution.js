function unary(fn) {
  return function (arg) {
    return fn(arg)
  }
}
