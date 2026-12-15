function myBind(fn, context, ...bound) {
  return function (...args) {
    return fn.apply(context, [...bound, ...args])
  }
}
