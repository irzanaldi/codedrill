export interface Matchers {
  toBe(expected: unknown): void
  toEqual(expected: unknown): void
}

export function makeExpect() {
  return function expect(received: unknown): Matchers {
    return {
      toBe(expected) {
        if (received !== expected) {
          throw new Error(`expected ${format(expected)}, got ${format(received)}`)
        }
      },
      toEqual(expected) {
        if (!deepEqual(received, expected)) {
          throw new Error(`expected ${format(expected)}, got ${format(received)}`)
        }
      },
    }
  }
}

function format(v: unknown): string {
  try {
    return JSON.stringify(v)
  } catch {
    return String(v)
  }
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
  const ka = Object.keys(a as object)
  const kb = Object.keys(b as object)
  if (ka.length !== kb.length) return false
  return ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
}
