// Pure, storage-agnostic progress tracking.
// The React hook (useProgress) wraps this with window.localStorage; these
// functions take a StorageLike so they are testable under node:test with an
// in-memory stub.

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export interface Progress {
  solved: string[]
  code: Record<string, string>
}

const KEY = 'codedrill:progress:v1'

export function emptyProgress(): Progress {
  return { solved: [], code: {} }
}

export function readProgress(storage: StorageLike): Progress {
  try {
    const raw = storage.getItem(KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw) as Partial<Progress>
    return {
      solved: Array.isArray(parsed.solved) ? parsed.solved.filter((s) => typeof s === 'string') : [],
      code: parsed.code && typeof parsed.code === 'object' ? (parsed.code as Record<string, string>) : {},
    }
  } catch {
    return emptyProgress()
  }
}

function write(storage: StorageLike, p: Progress): Progress {
  storage.setItem(KEY, JSON.stringify(p))
  return p
}

export function markSolved(storage: StorageLike, slug: string): Progress {
  const p = readProgress(storage)
  if (p.solved.includes(slug)) return p
  return write(storage, { ...p, solved: [...p.solved, slug] })
}

export function saveCode(storage: StorageLike, slug: string, code: string): Progress {
  const p = readProgress(storage)
  return write(storage, { ...p, code: { ...p.code, [slug]: code } })
}
