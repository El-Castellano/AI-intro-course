import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { eras } from './data'

/**
 * E (2D): interactive timeline of the automation/programming-language history.
 * Agency bar chart + era list + slider. Doubles as the course's timeline component.
 */
export function TimelineAnim() {
  const { t, lang, faNum } = useLang()
  const reduced = useReducedMotion()
  const [idx, setIdx] = useState(0)
  const era = eras[idx]

  return (
    <Viz
      title={t(ui.anim.eTitle)}
      caption={t(ui.anim.eCaption)}
      note={reduced ? t(ui.reducedMotion) : undefined}
      controls={
        <>
          <label className="viz-note" htmlFor="era-slider" style={{ margin: 0 }}>
            {t(ui.anim.eScrub)}
          </label>
          <input
            id="era-slider"
            type="range"
            min={0}
            max={eras.length - 1}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            style={{ flex: '1 1 220px' }}
          />
        </>
      }
    >
      {/* Agency bar chart (Latin digits, LTR frame) */}
      <svg viewBox="0 0 720 170" role="img" aria-label={t(ui.anim.eAgency)}>
        {eras.map((e, i) => {
          const h = 16 + (e.agency / 8) * 110
          const x = 30 + i * 77
          return (
            <g key={e.id} onClick={() => setIdx(i)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={140 - h}
                width="54"
                height={h}
                rx="6"
                fill={i === idx ? 'var(--accent)' : 'var(--surface-2)'}
                stroke={i === idx ? 'var(--accent)' : 'var(--border)'}
              />
              <text
                x={x + 27}
                y={158}
                textAnchor="middle"
                fontSize="11"
                fill={i === idx ? 'var(--accent)' : 'var(--muted)'}
              >
                {e.agency}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flow" lang={lang}>
        <div className="flow-box">
          <span className="flow-tag">{t(ui.anim.eWho)}</span>
          <p>
            <strong>{t(era.label)}</strong> — {t(era.who)}
          </p>
        </div>
        <div className="flow-box">
          <span className="flow-tag">{t(ui.anim.eAgency)}</span>
          <div className="progress-track" style={{ width: '100%', marginTop: 8 }}>
            <div className="progress-fill" style={{ width: `${(era.agency / 8) * 100}%` }} />
          </div>
          <p className="flow-sub">
            {faNum(era.agency)} / {faNum(8)}
          </p>
        </div>
      </div>

      {/* Full timeline list — clickable, keyboard reachable */}
      <ol className="tl-list">
        {eras.map((e, i) => (
          <li key={e.id}>
            <button
              type="button"
              className={`tl-btn${i === idx ? ' current' : ''}`}
              onClick={() => setIdx(i)}
              aria-current={i === idx ? 'true' : undefined}
            >
              <span className="tl-title">{t(e.label)}</span>
              <span className="tl-year">{t(e.who)}</span>
            </button>
          </li>
        ))}
      </ol>
    </Viz>
  )
}
