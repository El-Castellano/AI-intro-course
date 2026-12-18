import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { glossaryById } from '../content/glossary'

/**
 * Inline glossary term with an accessible popover.
 * Click/tap or keyboard toggles; Escape and outside clicks close.
 */
export function GlossaryTerm({ id, label }: { id: string; label?: string }) {
  const entry = glossaryById(id)
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLSpanElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!entry) return <>{label ?? id}</>

  const display = label ?? t(entry.term)

  return (
    <span className="gterm" ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className="gterm-btn"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        lang={lang}
      >
        {display}
      </button>
      {open && (
        <span className="gterm-pop" role="tooltip">
          <strong>{t(entry.term)}</strong>
          {t(entry.def)}
        </span>
      )}
    </span>
  )
}

/** Split text on {{glossary-id}} markup and render terms as GlossaryTerms. */
export function renderWithGlossary(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const re = /\{\{([a-z0-9-]+)\}\}/g
  let last = 0
  let m: RegExpExecArray | null
  let key = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(<GlossaryTerm key={`g${key++}`} id={m[1]} />)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}
