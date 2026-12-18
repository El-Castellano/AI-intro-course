import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'
import { misconceptions } from '../content/assessments'

/**
 * Misconception flip cards (recap chapter).
 * Front: the myth. Back: the correction. Flipping clears it in progress.
 */
export function Misconceptions() {
  const { t } = useLang()
  const { misCleared, clearMisconception } = useProgress()
  const [flipped, setFlipped] = useState<string[]>([])

  function flip(id: string) {
    setFlipped((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
    if (!misCleared.includes(id)) clearMisconception(id)
  }

  return (
    <section className="viz" aria-label={t(ui.misTitle)}>
      <h3>{t(ui.misTitle)}</h3>
      <p className="viz-caption">{t(ui.misIntro)}</p>
      <div className="flip-grid">
        {misconceptions.map((m) => {
          const isFlipped = flipped.includes(m.id)
          const cleared = misCleared.includes(m.id)
          return (
            <button
              key={m.id}
              type="button"
              className={`flip${isFlipped ? ' is-flipped' : ''}${cleared ? ' cleared' : ''}`}
              onClick={() => flip(m.id)}
              aria-pressed={isFlipped}
              aria-label={`${t(ui.flipCard)}: ${t(m.myth)}`}
            >
              <span className="flip-inner">
                <span className="flip-face front">
                  <span className="tag">{t(ui.mythLabel)}</span>
                  {t(m.myth)}
                  <span className="flip-check">{cleared ? '✓ ' : ''}{t(ui.flipCard)}</span>
                </span>
                <span className="flip-face back">
                  <span className="tag">{t(ui.truthLabel)}</span>
                  {t(m.truth)}
                  <span className="flip-check">✓ {t(ui.cleared)}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
