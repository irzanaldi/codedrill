function partial(fn, ...preset) {
  return function (...rest) {
    return fn.apply(this, [...preset, ...rest])
  }
}
