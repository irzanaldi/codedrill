interface Timer {
  id: number
  at: number
  cb: () => void
}

export function createFakeClock() {
  let now = 0
  let seq = 1
  let timers: Timer[] = []

  const setTimeout = (cb: () => void, ms = 0): number => {
    const id = seq++
    timers.push({ id, at: now + Math.max(0, ms), cb })
    return id
  }
  const clearTimeout = (id: number): void => {
    timers = timers.filter((t) => t.id !== id)
  }

  function tick(ms: number) {
    const target = now + ms
    // Fire due timers in time order; re-check after each (a callback may schedule more).
    for (;;) {
      const due = timers.filter((t) => t.at <= target).sort((a, b) => a.at - b.at)
      if (due.length === 0) break
      const next = due[0]
      timers = timers.filter((t) => t.id !== next.id)
      now = next.at
      next.cb()
    }
    now = target
  }

  const api = {
    setTimeout,
    clearTimeout,
    Date: { now: () => now },
  }
  return { api, tick }
}
