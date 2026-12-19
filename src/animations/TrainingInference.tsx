import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useLowPower3D, useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import {
  inferencePath,
  scatterTiming,
  spaceDotColors,
  spaceDots,
} from './data'

const TrainingInference3D = lazy(() =>
  import('./TrainingInference3D').then((m) => ({ default: m.TrainingInference3D })),
)

export type TrainingPhase = 'idle' | 'training' | 'trained' | 'inference' | 'done'

export interface TrainingInferenceViewProps {
  phase: TrainingPhase
  phaseStart: number
  phaseText: string
  controls: ReactNode
}

const PHASE_TEXT: Record<TrainingPhase, { en: string; fa: string }> = {
  idle: ui.anim.iIdle,
  training: ui.anim.iTraining,
  trained: ui.anim.iTrained,
  inference: ui.anim.iInferring,
  done: ui.anim.iDone,
}

/**
 * I: dots on a 3D coordinate system settle into clusters as training runs,
 * then inference traces a chosen path between them (analogy only, no math).
 * Low-power / reduced-motion devices get the step-by-step 2D SVG view; the
 * 2D view is also offered as a keyboard-friendly alternative to the canvas.
 */
export function TrainingInference() {
  const lowPower = useLowPower3D()
  const reduced = useReducedMotion()
  const { t } = useLang()
  const [show2D, setShow2D] = useState(false)
  const [phase, setPhase] = useState<TrainingPhase>('idle')
  const [phaseStart, setPhaseStart] = useState(0)
  const timers = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  function schedulePhase(next: TrainingPhase, ms: number) {
    timers.current.push(
      window.setTimeout(() => {
        setPhase(next)
        setPhaseStart(performance.now())
      }, ms),
    )
  }

  function train() {
    if (phase !== 'idle') return
    clearTimers()
    const now = performance.now()
    if (reduced) {
      setPhase('trained')
      setPhaseStart(now)
      return
    }
    setPhase('training')
    setPhaseStart(now)
    schedulePhase('trained', lowPower || show2D ? 1200 : scatterTiming.trainMs)
  }

  function infer() {
    if (phase !== 'trained') return
    clearTimers()
    const now = performance.now()
    if (reduced) {
      setPhase('done')
      setPhaseStart(now)
      return
    }
    setPhase('inference')
    setPhaseStart(now)
    schedulePhase('done', lowPower || show2D ? 1200 : scatterTiming.inferMs)
  }

  function reset() {
    clearTimers()
    setPhase('idle')
    setPhaseStart(performance.now())
  }

  const actionControls = (
    <>
      <button type="button" className="btn" onClick={train} disabled={phase !== 'idle'}>
        {t(ui.anim.iTrain)}
      </button>
      <button type="button" className="btn" onClick={infer} disabled={phase !== 'trained'}>
        {t(ui.anim.iInfer)}
      </button>
      <button type="button" className="btn ghost" onClick={reset} disabled={phase === 'idle'}>
        {t(ui.anim.iReset)}
      </button>
    </>
  )

  const phaseText = t(PHASE_TEXT[phase])

  if (lowPower || show2D) {
    return (
      <TrainingInference2D
        phase={phase}
        phaseText={phaseText}
        controls={
          <>
            {actionControls}
            {!lowPower && (
              <button type="button" className="btn ghost" onClick={() => setShow2D(false)}>
                {t(ui.show3dView)}
              </button>
            )}
          </>
        }
        fallbackNote={lowPower ? t(ui.fallback3d) : undefined}
      />
    )
  }

  return (
    <Suspense
      fallback={
        <Viz title={t(ui.anim.iTitle)} caption={t(ui.anim.iCaption)}>
          <p className="viz-note">{t(ui.loading3d)}</p>
        </Viz>
      }
    >
      <TrainingInference3D
        phase={phase}
        phaseStart={phaseStart}
        phaseText={phaseText}
        controls={
          <>
            {actionControls}
            <button type="button" className="btn ghost" onClick={() => setShow2D(true)}>
              {t(ui.show2dView)}
            </button>
          </>
        }
      />
    </Suspense>
  )
}

/* ---------------- 2D fallback (also keyboard-friendly) ---------------- */

const CX = 330
const CY = 240

function project([x, y, z]: readonly [number, number, number]): [number, number] {
  return [CX + x * 40 - z * 22, CY - y * 36 + z * 16]
}

function TrainingInference2D({
  phase,
  phaseText,
  controls,
  fallbackNote,
}: {
  phase: TrainingPhase
  phaseText: string
  controls: ReactNode
  fallbackNote?: string
}) {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const dotsAtEnd = phase !== 'idle'
  const pathShown = phase === 'inference' || phase === 'done'
  const pathSet = new Set(inferencePath)
  const pathPoints = inferencePath.map((id) => {
    const dot = spaceDots.find((d) => d.id === id)!
    return project(dot.end)
  })
  const hops = pathPoints.slice(1).map((b, i) => {
    const a = pathPoints[i]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { a, b, len, delay: reduced ? '0s' : `${i * 0.16}s` }
  })

  return (
    <Viz
      title={t(ui.anim.iTitle)}
      caption={t(ui.anim.iCaption)}
      hint={t(ui.anim.iHint)}
      controls={controls}
      note={fallbackNote}
    >
      <svg
        className="scatter-svg"
        viewBox="0 0 640 380"
        role="img"
        aria-label={t(ui.anim.iTitle)}
      >
        <defs>
          <marker
            id="ti-axis-arrow"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--muted)" />
          </marker>
          <marker
            id="ti-path-arrow"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--path)" />
          </marker>
        </defs>

        {/* floor grid (x/z plane) */}
        <g stroke="var(--border)" strokeWidth="1">
          {Array.from({ length: 11 }, (_, i) => i - 5).map((v) => {
            const xa = project([v, 0, -5])
            const xb = project([v, 0, 5])
            const za = project([-5, 0, v])
            const zb = project([5, 0, v])
            return (
              <g key={v}>
                <line x1={xa[0]} y1={xa[1]} x2={xb[0]} y2={xb[1]} />
                <line x1={za[0]} y1={za[1]} x2={zb[0]} y2={zb[1]} />
              </g>
            )
          })}
        </g>

        {/* coordinate axes */}
        <g stroke="var(--muted)" strokeWidth="2" markerEnd="url(#ti-axis-arrow)">
          {(
            [
              [6.2, 0, 0],
              [0, 5.4, 0],
              [0, 0, 6.2],
            ] as const
          ).map((end, i) => {
            const [ox, oy] = project([0, 0, 0])
            const [px, py] = project(end)
            return <line key={i} x1={ox} y1={oy} x2={px} y2={py} />
          })}
        </g>
        {(
          [
            { p: [6.55, 0, 0], label: 'X' },
            { p: [0, 5.75, 0], label: 'Y' },
            { p: [0, 0, 6.55], label: 'Z' },
          ] as const
        ).map(({ p, label }) => {
          const [px, py] = project(p)
          return (
            <text
              key={label}
              x={px}
              y={py}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="15"
              fontWeight="700"
              fill="var(--text)"
            >
              {label}
            </text>
          )
        })}

        {/* dots (move from start → end when training completes) */}
        {spaceDots.map((d) => {
          const [sx, sy] = project(dotsAtEnd ? d.end : d.start)
          const inPath = pathShown && pathSet.has(d.id)
          return (
            <g
              key={d.id}
              className="scatter-dot"
              style={{ transform: `translate(${sx}px, ${sy}px)` }}
            >
              {inPath && (
                <circle r="12" fill="none" stroke="var(--path)" strokeWidth="2" />
              )}
              <circle
                r="7"
                fill={spaceDotColors[d.group]}
                stroke="var(--surface)"
                strokeWidth="2"
              />
            </g>
          )
        })}

        {/* chosen inference path */}
        {hops.map((h, i) => (
          <line
            key={i}
            className="scatter-hop"
            x1={h.a[0]}
            y1={h.a[1]}
            x2={h.b[0]}
            y2={h.b[1]}
            stroke="var(--path)"
            strokeWidth="4"
            strokeLinecap="round"
            markerEnd="url(#ti-path-arrow)"
            style={{
              strokeDasharray: h.len,
              strokeDashoffset: pathShown ? 0 : h.len,
              opacity: pathShown ? 1 : 0,
              transitionDelay: h.delay,
            }}
          />
        ))}
      </svg>
      <p className="viz-note" lang={lang} aria-live="polite">
        {phaseText}
      </p>
    </Viz>
  )
}
