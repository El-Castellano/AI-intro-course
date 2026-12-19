import { lazy, Suspense, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useLowPower3D } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { inspectionPoints } from './data'

const AgentSandbox3D = lazy(() =>
  import('./AgentSandbox3D').then((m) => ({ default: m.AgentSandbox3D })),
)

/**
 * G: an inspection agent in a hangar environment (aerospace case study).
 * Observe → think → act, one click per stage; points light up when inspected.
 * Low-power devices get the static top-down 2D floor plan.
 */
export function AgentSandbox() {
  const lowPower = useLowPower3D()
  const { t } = useLang()
  const { state, done, advance, reset, bubble } = useLoopLogic()
  const viewProps: AgentSandboxViewProps = { state, done, advance, reset, bubble }

  if (lowPower) return <AgentSandbox2D {...viewProps} />

  return (
    <Suspense
      fallback={
        <Viz title={t(ui.anim.gTitle)} caption={t(ui.anim.gCaption)}>
          <p className="viz-note">{t(ui.loading3d)}</p>
        </Viz>
      }
    >
      <AgentSandbox3D {...viewProps} />
    </Suspense>
  )
}

export interface LoopState {
  checked: number[]
  stage: 0 | 1
}

export interface AgentSandboxViewProps {
  state: LoopState
  done: boolean
  advance: () => void
  reset: () => void
  bubble: string
}

const START: LoopState = { checked: [], stage: 0 }

function useLoopLogic() {
  const { t } = useLang()
  const [state, setState] = useState<LoopState>(START)
  const done = state.checked.length === inspectionPoints.length
  const nextIdx = inspectionPoints.findIndex((_, i) => !state.checked.includes(i))

  function advance() {
    if (done) return
    if (state.stage === 0) {
      setState((s) => ({ ...s, stage: 1 }))
    } else {
      setState((s) => ({ checked: [...s.checked, nextIdx], stage: 0 }))
    }
  }

  function reset() {
    setState(START)
  }

  // Bubble text is derived on every render so a language switch relabels it.
  const lastChecked = state.checked[state.checked.length - 1]
  let bubble = t(ui.anim.gGoal)
  if (state.stage === 1 && nextIdx >= 0) {
    bubble = `${t(ui.anim.gThought)} → ${inspectionPoints[nextIdx].id}`
  } else if (done) {
    bubble = t(ui.anim.gDone)
  } else if (lastChecked !== undefined) {
    bubble = `${t(ui.anim.gFeedback)}: ${inspectionPoints[lastChecked].id} ✓`
  }

  return { state, done, nextIdx, advance, reset, bubble }
}

/* ---------------- 2D fallback ---------------- */

function svgX(x: number) {
  return 40 + (x + 4) * 45
}
function svgZ(z: number) {
  return 30 + (z + 3) * 45
}

function AgentSandbox2D({ state, done, advance, reset, bubble }: AgentSandboxViewProps) {
  const { t, lang } = useLang()
  const lastChecked = state.checked[state.checked.length - 1]
  const drone =
    lastChecked === undefined
      ? { x: 0, z: 0 }
      : inspectionPoints[lastChecked]

  return (
    <Viz
      title={t(ui.anim.gTitle)}
      caption={t(ui.anim.gCaption)}
      note={`${t(ui.fallback3d)} · ${t(ui.anim.gGoal)}`}
      controls={
        <>
          <button type="button" className="btn" onClick={advance} disabled={done}>
            {t(ui.anim.gStep)}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {t(ui.anim.gReset)}
          </button>
        </>
      }
    >
      <svg viewBox="0 0 440 300" role="img" aria-label={t(ui.anim.gTitle)}>
        <rect x="20" y="15" width="400" height="270" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
        {inspectionPoints.map((p, i) => {
          const checked = state.checked.includes(i)
          return (
            <g key={p.id}>
              <circle
                cx={svgX(p.x)}
                cy={svgZ(p.z)}
                r="16"
                fill={checked ? 'var(--success)' : 'var(--warn-soft)'}
                stroke={checked ? 'var(--success)' : 'var(--warn-border)'}
                strokeWidth="3"
              />
              <text
                x={svgX(p.x)}
                y={svgZ(p.z) + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={checked ? 'var(--on-success)' : 'var(--warn-border)'}
              >
                {p.id}
              </text>
            </g>
          )
        })}
        <g
          className={state.stage === 1 ? 'drone thinking' : 'drone'}
          style={{ transform: `translate(${svgX(drone.x)}px, ${svgZ(drone.z)}px)` }}
        >
          <rect x="-14" y="-8" width="28" height="16" rx="5" fill="var(--accent)" />
          <circle cx="-14" cy="-8" r="5" fill="var(--muted)" />
          <circle cx="14" cy="-8" r="5" fill="var(--muted)" />
          <circle cx="-14" cy="8" r="5" fill="var(--muted)" />
          <circle cx="14" cy="8" r="5" fill="var(--muted)" />
        </g>
      </svg>

      <p className="viz-note" lang={lang} aria-live="polite">
        {bubble}
      </p>
    </Viz>
  )
}
