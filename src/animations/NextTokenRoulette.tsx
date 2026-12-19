import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { tokenCandidates, tokenSentenceStart } from './data'

const MAX_TOKENS = 12

function weightedPick(): number {
  const total = tokenCandidates.reduce((s, c) => s + c.weight, 0)
  let r = Math.random() * total
  for (let i = 0; i < tokenCandidates.length; i++) {
    r -= tokenCandidates[i].weight
    if (r <= 0) return i
  }
  return 0
}

/**
 * A (2D): next-token prediction as a weighted draw.
 * Bars show candidate weights; the sweep picks one; the pick is appended
 * and becomes part of the next input (output → input).
 */
export function NextTokenRoulette() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const [tokens, setTokens] = useState<string[]>(tokenSentenceStart[lang])
  const [sweep, setSweep] = useState<number | null>(null)
  const [chosen, setChosen] = useState<number | null>(null)
  const timers = useRef<number[]>([])

  // Language switch restarts the demo sentence in the new language.
  useEffect(() => {
    clearAll()
    setTokens(tokenSentenceStart[lang])
    setChosen(null)
    setSweep(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  useEffect(() => clearAll, [])

  function clearAll() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }

  function finish(pick: number) {
    setSweep(null)
    setChosen(pick)
    const id = window.setTimeout(() => {
      setTokens((prev) =>
        prev.length >= MAX_TOKENS
          ? [...tokenSentenceStart[lang]]
          : [...prev, tokenCandidates[pick].word[lang]],
      )
      setChosen(null)
    }, 750)
    timers.current.push(id)
  }

  function predict() {
    if (sweep !== null || chosen !== null) return
    const pick = weightedPick()
    if (reduced) {
      finish(pick)
      return
    }
    // Sweep the bars with decreasing speed, then land on the weighted pick.
    let delay = 90
    let step = 0
    const schedule = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms))
    }
    const tick = () => {
      setSweep(step % tokenCandidates.length)
      step++
      if (step < 10) {
        delay += 35
        schedule(tick, delay)
      } else {
        finish(pick)
      }
    }
    schedule(tick, delay)
  }

  function reset() {
    clearAll()
    setTokens(tokenSentenceStart[lang])
    setSweep(null)
    setChosen(null)
  }

  const busy = sweep !== null || chosen !== null
  const barMax = Math.max(...tokenCandidates.map((c) => c.weight))

  return (
    <Viz
      title={t(ui.anim.aTitle)}
      caption={t(ui.anim.aCaption)}
      note={reduced ? t(ui.reducedMotion) : undefined}
      controls={
        <>
          <button type="button" className="btn" onClick={predict} disabled={busy}>
            {t(ui.anim.aSpin)}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {t(ui.anim.aReset)}
          </button>
        </>
      }
    >
      {/* Input sentence = growing chips */}
      <p className="viz-note" lang={lang}>
        <strong>{t(ui.anim.aInput)}:</strong>{' '}
        <span className="token-row" lang={lang}>
          {tokens.map((tok, i) => (
            <span key={i} className="token-chip">
              {tok}
            </span>
          ))}
        </span>
      </p>

      {/* Weighted candidate bars */}
      <svg viewBox="0 0 640 220" role="img" aria-label={t(ui.anim.aTitle)}>
        {tokenCandidates.map((c, i) => {
          const h = (c.weight / barMax) * 140
          const x = 40 + i * 120
          const isSweep = sweep === i
          const isChosen = chosen === i
          return (
            <g key={i}>
              <rect
                x={x}
                y={170 - h}
                width="84"
                height={h}
                rx="8"
                fill={isChosen ? 'var(--success)' : isSweep ? 'var(--accent)' : 'var(--surface-2)'}
                stroke={isChosen ? 'var(--success)' : isSweep ? 'var(--accent)' : 'var(--border)'}
                strokeWidth="2"
              />
              <text
                x={x + 42}
                y={170 - h - 10}
                textAnchor="middle"
                fontSize="13"
                fontWeight={isChosen || isSweep ? '700' : '400'}
                fill="var(--text)"
              >
                {c.weight}%
              </text>
              <text x={x + 42} y={194} textAnchor="middle" fontSize="14" fill="var(--text)">
                {t(c.word)}
              </text>
            </g>
          )
        })}
        <text x={320} y={216} textAnchor="middle" fontSize="12" fill="var(--muted)">
          {t(ui.anim.aFeed)}
        </text>
      </svg>

      <p className="viz-note" lang={lang} aria-live="polite">
        <strong>{t(ui.anim.aChosen)}:</strong>{' '}
        {chosen !== null ? t(tokenCandidates[chosen].word) : '—'}
      </p>
    </Viz>
  )
}
