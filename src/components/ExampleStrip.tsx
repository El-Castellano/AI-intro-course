import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { exampleItems, type ExampleCategory } from '../content/examples'

const CATEGORIES: ExampleCategory[] = ['deterministic', 'scientific', 'generative']

/**
 * Mini-interactive for the "What is AI?" chapter (S12):
 * classify six everyday systems; wrong picks can be retried, solved cards explain why.
 */
export function ExampleStrip() {
  const { t, faNum } = useLang()
  const [solved, setSolved] = useState<Record<string, ExampleCategory>>({})
  const [wrong, setWrong] = useState<Record<string, ExampleCategory | undefined>>({})

  const count = exampleItems.filter((it) => solved[it.id] === it.cat).length
  const anyProgress = Object.keys(solved).length > 0 || Object.values(wrong).some(Boolean)

  function reset() {
    setSolved({})
    setWrong({})
  }

  function choose(id: string, cat: ExampleCategory, correct: ExampleCategory) {
    if (solved[id] === correct) return
    if (cat === correct) {
      setSolved((s) => ({ ...s, [id]: cat }))
      setWrong((w) => ({ ...w, [id]: undefined }))
    } else {
      setWrong((w) => ({ ...w, [id]: cat }))
    }
  }

  function labelFor(cat: ExampleCategory): string {
    if (cat === 'deterministic') return t(ui.examples.deterministic)
    if (cat === 'scientific') return t(ui.examples.scientific)
    return t(ui.examples.generative)
  }

  return (
    <section className="viz examples" aria-labelledby="examples-title">
      <div className="examples-head">
        <h3 id="examples-title">{t(ui.examples.title)}</h3>
        <span className="ex-progress">
          {t(ui.examples.progress)}: {faNum(count)}/{faNum(exampleItems.length)}
        </span>
      </div>
      <p className="viz-caption">{t(ui.examples.caption)}</p>
      <ul className="ex-list">
        {exampleItems.map((it) => {
          const isSolved = solved[it.id] === it.cat
          const wrongCat = wrong[it.id]
          return (
            <li key={it.id} className={`ex-item${isSolved ? ' is-solved' : ''}`}>
              <p className="ex-label">{t(it.label)}</p>
              <div className="ex-cats" role="group" aria-label={t(it.label)}>
                {CATEGORIES.map((cat) => {
                  const cls =
                    isSolved && cat === it.cat
                      ? 'ex-cat is-correct'
                      : !isSolved && wrongCat === cat
                        ? 'ex-cat is-wrong'
                        : 'ex-cat'
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={cls}
                      onClick={() => choose(it.id, cat, it.cat)}
                      disabled={isSolved}
                      aria-pressed={isSolved ? cat === it.cat : wrongCat === cat}
                    >
                      {labelFor(cat)}
                    </button>
                  )
                })}
              </div>
              <div aria-live="polite">
                {isSolved && (
                  <p className="ex-why">
                    ✓ <span className="sr-only">{t(ui.examples.solvedLabel)}: </span>
                    {t(it.why)}
                  </p>
                )}
                {!isSolved && wrongCat && <p className="ex-try">{t(ui.examples.wrong)}</p>}
              </div>
            </li>
          )
        })}
      </ul>
      {anyProgress && (
        <div className="btn-row">
          <button
            type="button"
            className="btn ghost"
            onClick={reset}
            disabled={count === exampleItems.length}
          >
            {t(ui.examples.reset)}
          </button>
        </div>
      )}
    </section>
  )
}
