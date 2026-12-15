import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeExpect } from '../assert.ts'

test('makeExpect: passes when equal', () => {
  const expect = makeExpect()
  assert.doesNotThrow(() => expect(2).toBe(2))
})

test('makeExpect: throws with message when not equal', () => {
  const expect = makeExpect()
  assert.throws(() => expect(1).toBe(2), /expected 2, got 1/)
})

test('makeExpect: toEqual deep-compares', () => {
  const expect = makeExpect()
  assert.doesNotThrow(() => expect([1, 2]).toEqual([1, 2]))
  assert.throws(() => expect([1]).toEqual([2]))
})
