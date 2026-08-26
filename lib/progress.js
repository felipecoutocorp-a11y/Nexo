'use client'

import { useEffect, useState } from 'react'

export function useProgress(key = 'nexo_progress') {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : { xp: 0, streak: 0, completed: {} }
    } catch {
      return { xp: 0, streak: 0, completed: {} }
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {}
  }, [key, state])

  function markCompleted(textId) {
    setState((s) => ({ ...s, xp: s.xp + 20, completed: { ...s.completed, [textId]: true } }))
  }

  return { state, setState, markCompleted }
}
