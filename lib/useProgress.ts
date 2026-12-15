'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  readProgress,
  markSolved as _markSolved,
  saveCode as _saveCode,
  emptyProgress,
  type Progress,
} from './progress'

/**
 * Client hook over localStorage-backed progress. `loaded` is false during SSR
 * and the first client render (storage not yet read), so consumers can avoid
 * clobbering restored state before it arrives.
 */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>(emptyProgress)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setProgress(readProgress(window.localStorage))
    setLoaded(true)
  }, [])

  const markSolved = useCallback((slug: string) => {
    setProgress(_markSolved(window.localStorage, slug))
  }, [])

  const saveCode = useCallback((slug: string, code: string) => {
    setProgress(_saveCode(window.localStorage, slug, code))
  }, [])

  return { progress, loaded, markSolved, saveCode }
}
