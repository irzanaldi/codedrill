import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readProgress, markSolved, saveCode, emptyProgress, type StorageLike } from '../progress.ts'

function memStorage(): StorageLike {
  const map = new Map<string, string>()
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
  }
}

test('empty by default', () => {
  assert.deepEqual(readProgress(memStorage()), emptyProgress())
})

test('markSolved persists and is idempotent', () => {
  const s = memStorage()
  markSolved(s, 'throttle')
  markSolved(s, 'throttle')
  assert.deepEqual(readProgress(s).solved, ['throttle'])
})

test('saveCode stores per-slug code', () => {
  const s = memStorage()
  saveCode(s, 'throttle', 'const x = 1')
  assert.equal(readProgress(s).code['throttle'], 'const x = 1')
})

test('solved and code coexist across writes', () => {
  const s = memStorage()
  saveCode(s, 'throttle', 'code A')
  markSolved(s, 'throttle')
  saveCode(s, 'throttle', 'code B')
  const p = readProgress(s)
  assert.deepEqual(p.solved, ['throttle'])
  assert.equal(p.code['throttle'], 'code B')
})

test('corrupt storage falls back to empty', () => {
  const s = memStorage()
  s.setItem('codedrill:progress:v1', '{not json')
  assert.deepEqual(readProgress(s), emptyProgress())
})
