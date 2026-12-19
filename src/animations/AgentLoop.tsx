import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { loopStages } from './data'

type StageId = 'observe' | 'think' | 'act'

const NODES: Record<StageId, { x: number; y: number }> = {
  observe: { x: 280, y: 50 },
  think: { x: 390, y: 160 },
  act: { x: 280, y: 270 },
}

/**
 * D (2D): the agent loop — observe → think → act → observe.
 * Toggle thinking off to see a reacting agent skip planning.
 */
export function AgentLoop() {
  const { t, lang, faNum } = useLang()
  const reduced = useReducedMotion()
  const [withThinking, setWithThinking] = useState(true)
  const [stage, setStage] = useState<StageId>('observe')
  const [loops, setLoops] = useState(0)

  const sequence: StageId[] = withThinking ? ['observe', 'think', 'act'] : ['observe', 'act']

  function step() {
    const i = sequence.indexOf(stage)
    const nextIdx = (i + 1) % sequence.length
    if (nextIdx === 0) setLoops((l) => l + 1)
    setStage(sequence[nextIdx])
  }

  function reset() {
    setStage('observe')
    setLoops(0)
  }

  const pos = NODES[stage]
  const stageText = loopStages.find((s) => s.id === stage)!.text

  return (
    <Viz
      title={t(ui.anim.dTitle)}
      caption={t(ui.anim.dCaption)}
      note={`${t(ui.anim.dEnvNote)}${reduced ? ' ' + t(ui.reducedMotion) : ''}`}
      controls={
        <>
          <button type="button" className="btn" onClick={step}>
            {t(ui.anim.dStep)}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {t(ui.anim.dReset)}
          </button>
          <div className="seg" role="group" aria-label={t(ui.anim.dTitle)}>
            <button type="button" aria-pressed={withThinking} onClick={() => { setWithThinking(true); setStage('observe'); }}>
              {t(ui.anim.dWith)}
            </button>
            <button type="button" aria-pressed={!withThinking} onClick={() => { setWithThinking(false); setStage('observe'); }}>
              {t(ui.anim.dWithout)}
            </button>
          </div>
        </>
      }
    >
      <svg viewBox="0 0 560 320" role="img" aria-label={t(ui.anim.dTitle)}>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* right-side arcs: observe → think → act */}
        <path
          d="M280,50 A110,110 0 0 1 390,160"
          fill="none"
          stroke={withThinking ? 'var(--accent)' : 'var(--border)'}
          strokeWidth="3"
          markerEnd="url(#arrow)"
          opacity={withThinking ? 1 : 0.35}
        />
        <path
          d="M390,160 A110,110 0 0 1 280,270"
          fill="none"
          stroke={withThinking ? 'var(--accent)' : 'var(--border)'}
          strokeWidth="3"
          markerEnd="url(#arrow)"
          opacity={withThinking ? 1 : 0.35}
        />
        {/* left arc: act → observe (and observe → act when thinking is off) */}
        <path
          d="M280,270 A110,110 0 0 1 280,50"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          markerEnd="url(#arrow)"
        />
        {!withThinking && (
          <path d="M280,50 A110,110 0 0 0 280,270" fill="none" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
        )}

        {(Object.keys(NODES) as StageId[]).map((id) => {
          const n = NODES[id]
          const dim = id === 'think' && !withThinking
          const active = stage === id
          return (
            <g key={id} opacity={dim ? 0.3 : 1}>
              <circle
                cx={n.x}
                cy={n.y}
                r="30"
                fill={active ? 'var(--accent)' : 'var(--surface)'}
                stroke="var(--accent)"
                strokeWidth="3"
              />
              <text
                x={n.x}
                y={n.y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={active ? 'var(--on-accent)' : 'var(--accent)'}
              >
                {t(
                  id === 'observe'
                    ? ui.anim.dObserve
                    : id === 'think'
                      ? ui.anim.dThink
                      : ui.anim.dAct,
                )}
              </text>
            </g>
          )
        })}

        {/* travelling token */}
        <circle
          cx={280}
          cy={160}
          r="9"
          fill="var(--accent)"
          className={reduced ? '' : 'loop-dot'}
          style={{ transform: `translate(${pos.x - 280}px, ${pos.y - 160}px)` }}
        />
      </svg>

      <p className="viz-note" lang={lang} aria-live="polite">
        {t(stageText)} · {t(ui.anim.dLoops)}: {faNum(loops)}
      </p>
    </Viz>
  )
}
