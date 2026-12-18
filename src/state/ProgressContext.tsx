import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const KEY = 'ai-course-progress'

export interface ProgressState {
  /** Chapter ids the learner opened. */
  visited: string[]
  /** Chapter ids whose check-your-understanding was answered correctly. */
  checks: string[]
  /** Misconception card ids flipped/cleared. */
  misCleared: string[]
  /** Best first-try score on the final quiz. */
  quizBest: { score: number; total: number } | null
}

const EMPTY: ProgressState = { visited: [], checks: [], misCleared: [], quizBest: null }

interface ProgressApi extends ProgressState {
  markVisited: (id: string) => void
  markCheck: (id: string) => void
  clearMisconception: (id: string) => void
  recordQuiz: (score: number, total: number) => void
  reset: () => void
}

const Ctx = createContext<ProgressApi | null>(null)

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
      checks: Array.isArray(parsed.checks) ? parsed.checks : [],
      misCleared: Array.isArray(parsed.misCleared) ? parsed.misCleared : [],
      quizBest:
        parsed.quizBest && typeof parsed.quizBest.score === 'number'
          ? { score: parsed.quizBest.score, total: parsed.quizBest.total }
          : null,
    }
  } catch {
    return EMPTY
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const add = useCallback((key: 'visited' | 'checks' | 'misCleared', id: string) => {
    setState((prev) => (prev[key].includes(id) ? prev : { ...prev, [key]: [...prev[key], id] }))
  }, [])

  const markVisited = useCallback((id: string) => add('visited', id), [add])
  const markCheck = useCallback((id: string) => add('checks', id), [add])
  const clearMisconception = useCallback((id: string) => add('misCleared', id), [add])

  const recordQuiz = useCallback((score: number, total: number) => {
    setState((prev) => {
      const best = prev.quizBest
      // Persist the best first-try score; retries never lower it.
      if (best && best.score >= score) return prev
      return { ...prev, quizBest: { score, total } }
    })
  }, [])

  const reset = useCallback(() => setState(EMPTY), [])

  const value = useMemo<ProgressApi>(
    () => ({ ...state, markVisited, markCheck, clearMisconception, recordQuiz, reset }),
    [state, markVisited, markCheck, clearMisconception, recordQuiz, reset],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useProgress(): ProgressApi {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
