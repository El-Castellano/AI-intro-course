import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { spotlightSentence } from './data'

const GROUP_COLORS = ['#7aa2f7', '#e0af68', '#9ece6a', '#9aa0b4']

/**
 * B (2D): context as a spotlight. Click a word; related words light up.
 * Analogy-level: relevance comes from topic groups, not real attention math.
 */
export function AttentionSpotlight() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const sentence = spotlightSentence[lang]
  const [query, setQuery] = useState<number | null>(null)

  // Language switch changes token count/grouping → clear the stale selection.
  useEffect(() => {
    setQuery(null)
  }, [lang])

  function relevance(i: number): number {
    if (query === null) return 0.5
    if (i === query) return 1
    return sentence.groups[i] === sentence.groups[query] ? 0.7 : 0.15
  }

  return (
    <Viz
      title={t(ui.anim.bTitle)}
      caption={t(ui.anim.bCaption)}
      hint={query === null ? t(ui.anim.bHint) : undefined}
      note={reduced ? t(ui.reducedMotion) : undefined}
    >
      <div className="spotlight" lang={lang}>
        {sentence.tokens.map((tok, i) => {
          const rel = relevance(i)
          const isQuery = query === i
          return (
            <button
              key={i}
              type="button"
              className={`chip${isQuery ? ' query' : ''}`}
              style={{
                opacity: query === null ? 1 : 0.35 + rel * 0.65,
                borderColor: query !== null && rel >= 0.7 ? GROUP_COLORS[sentence.groups[i]] : undefined,
              }}
              onClick={() => setQuery(i)}
              aria-pressed={isQuery}
            >
              <span>{tok}</span>
              <span className="chip-bar" aria-hidden="true">
                <span
                  className="chip-bar-fill"
                  style={{
                    width: `${Math.round(rel * 100)}%`,
                    background: GROUP_COLORS[sentence.groups[i]],
                  }}
                />
              </span>
              {isQuery && <span className="sr-only">{t(ui.anim.bHint)}</span>}
            </button>
          )
        })}
      </div>
      <p className="viz-note" lang={lang}>
        {t(ui.anim.bRelevance)}:{' '}
        {query === null
          ? '—'
          : sentence.tokens
              .filter((_, i) => i !== query && relevance(i) >= 0.7)
              .join(lang === 'fa' ? '، ' : ', ') || '—'}
      </p>
    </Viz>
  )
}
