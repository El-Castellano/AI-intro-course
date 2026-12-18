import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { exitTicket } from '../content/exitTicket'
import { renderWithGlossary } from './GlossaryTerm'

/**
 * Exit ticket on the recap chapter: finish each sentence from memory,
 * then reveal a model answer to compare (no persistence needed).
 */
export function ExitTicket() {
  const { t } = useLang()
  const [open, setOpen] = useState<string[]>([])

  function toggle(id: string) {
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))
  }

  return (
    <section className="check exit-ticket" aria-labelledby="exit-title">
      <h2 id="exit-title">{t(exitTicket.title)}</h2>
      <p>{t(exitTicket.intro)}</p>
      <ol className="exit-list">
        {exitTicket.prompts.map((p) => {
          const isOpen = open.includes(p.id)
          return (
            <li key={p.id}>
              <p className="exit-prompt">{renderWithGlossary(t(p.prompt))}</p>
              <button
                type="button"
                className="btn ghost"
                aria-expanded={isOpen}
                aria-controls={`exit-answer-${p.id}`}
                onClick={() => toggle(p.id)}
              >
                {isOpen ? t(ui.exitHide) : t(ui.exitReveal)}
              </button>
              {isOpen && (
                <p id={`exit-answer-${p.id}`} className="exit-answer">
                  {renderWithGlossary(t(p.answer))}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
