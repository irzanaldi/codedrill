function negate(fn) {
  return function (...args) {
    return !fn.apply(this, args)
  }
}
