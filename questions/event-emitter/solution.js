function createEmitter() {
  const listeners = {}
  return {
    on(event, fn) {
      if (!listeners[event]) listeners[event] = []
      listeners[event].push(fn)
    },
    off(event, fn) {
      listeners[event] = (listeners[event] || []).filter((l) => l !== fn)
    },
    emit(event, ...args) {
      ;(listeners[event] || []).forEach((fn) => fn(...args))
    },
  }
}
