import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { thoughtSteps } from './data'

/** C (2D): output fed back as input — a train of thought, one link at a time. */
export function TrainOfThought() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)

  const steps = thoughtSteps.slice(0, count)
  const done = count >= thoughtSteps.length

  return (
    <Viz
      title={t(ui.anim.cTitle)}
      caption={t(ui.anim.cCaption)}
      note={reduced ? t(ui.reducedMotion) : undefined}
      controls={
        <>
          <button
            type="button"
            className="btn"
            onClick={() => setCount((c) => Math.min(c + 1, thoughtSteps.length))}
            disabled={done}
          >
            {t(ui.anim.cAdd)}
          </button>
          <button type="button" className="btn ghost" onClick={() => setCount(0)} disabled={count === 0}>
            {t(ui.anim.cReset)}
          </button>
        </>
      }
    >
      <div className="flow thought-flow" lang={lang}>
        <div className="flow-box task">
          <span className="flow-tag">{t(ui.anim.cTask)}</span>
        </div>
        <div className={`flow-arrow${reduced ? '' : ' moving'}`} aria-hidden="true">
          <span className="packet" />
        </div>
        <div className="flow-box machine">
          <span className="flow-tag">{t(ui.anim.cModel)}</span>
        </div>
        <div className="thought-steps">
          {steps.length === 0 && (
            <p className="viz-caption">{t(ui.anim.cCaption)}</p>
          )}
          {steps.map((s, i) => (
            <div key={i} className={`thought-step${reduced ? '' : ' appear'}`}>
              <span className="step-num">{i + 1}</span>
              <span>{t(s)}</span>
            </div>
          ))}
          {steps.length > 0 && !done && (
            <p className="feed-label">{t(ui.anim.cFeed)}</p>
          )}
          {done && <p className="feed-label">✓ {t(ui.anim.cFeed)}</p>}
        </div>
      </div>
    </Viz>
  )
}
