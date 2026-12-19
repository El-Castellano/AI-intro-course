import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { chapters, chapterHref } from '../content'
import { shortLabels } from './data'

const X0 = 52
const DX = 92
const Y = 78

/**
 * Course-map (2D): eight stops, a dot travelling the path, click to jump.
 * Used by the welcome and roadmap chapters.
 */
export function RoadmapAnim() {
  const { t, lang, faNum } = useLang()
  const reduced = useReducedMotion()
  const [pos, setPos] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setPos((p) => (p + 1) % chapters.length), 1600)
    return () => window.clearInterval(timer)
  }, [reduced])

  const nodes = chapters.map((ch, i) => ({
    id: ch.meta.id,
    x: X0 + i * DX,
    label: t(shortLabels[ch.meta.id] ?? ch.meta.title),
    above: i % 2 === 0,
  }))

  return (
    <Viz
      title={t(ui.anim.roadmapTitle)}
      caption={t(ui.anim.roadmapCaption)}
      hint={t(ui.anim.roadmapPick)}
      note={reduced ? t(ui.reducedMotion) : undefined}
    >
      <svg viewBox="0 0 720 170" role="img" aria-label={t(ui.anim.roadmapTitle)}>
        <line
          x1={nodes[0].x}
          y1={Y}
          x2={nodes[nodes.length - 1].x}
          y2={Y}
          stroke="var(--border)"
          strokeWidth="4"
        />
        {nodes.map((n, i) => (
          <a key={n.id} href={chapterHref(n.id)} aria-label={n.label}>
            <circle
              cx={n.x}
              cy={Y}
              r="15"
              fill={i === pos ? 'var(--accent)' : 'var(--surface)'}
              stroke="var(--accent)"
              strokeWidth="3"
            />
            <text
              x={n.x}
              y={Y + 5}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={i === pos ? 'var(--on-accent)' : 'var(--accent)'}
            >
              {faNum(i)}
            </text>
            <text
              x={n.x}
              y={n.above ? Y - 28 : Y + 44}
              textAnchor="middle"
              fontSize="12.5"
              fill="var(--text)"
            >
              {n.label}
            </text>
          </a>
        ))}
        {!reduced && (
          <circle cx={nodes[pos].x} cy={Y + 26} r="5" fill="var(--accent)" opacity="0.85" />
        )}
      </svg>
      <span className="sr-only" lang={lang}>
        {t(ui.anim.roadmapPick)}
      </span>
    </Viz>
  )
}
