import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Bi, BiList, Lang } from '../data/types'

const LANG_KEY = 'ai-course-lang'

interface LangState {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (l: Lang) => void
  t: (bi: Bi) => string
  tList: (bi: BiList) => string[]
  /** Western digits → Persian digits when the UI is Farsi (prose/UI numbers only; diagrams stay LTR with Latin digits). */
  faNum: (value: string | number) => string
}

const LangCtx = createContext<LangState | null>(null)

function readLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'fa' || saved === 'en') return saved
  } catch {
    /* ignore */
  }
  return 'en'
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'fa' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])

  const t = useCallback((bi: Bi) => bi[lang], [lang])
  const tList = useCallback((bi: BiList) => bi[lang], [lang])

  const faNum = useCallback(
    (value: string | number) => {
      const s = String(value)
      if (lang !== 'fa') return s
      return s.replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)])
    },
    [lang],
  )

  const value = useMemo<LangState>(
    () => ({ lang, dir: lang === 'fa' ? 'rtl' : 'ltr', setLang, t, tList, faNum }),
    [lang, setLang, t, tList, faNum],
  )

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useLang(): LangState {
  const ctx = useContext(LangCtx)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
