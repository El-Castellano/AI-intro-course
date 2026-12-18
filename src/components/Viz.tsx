import type { ReactNode } from 'react'

interface VizProps {
  title: string
  caption: string
  /** Extra hint line shown under the caption. */
  hint?: string
  /** Controls row (buttons, toggles) — always rendered in LTR frame order. */
  controls?: ReactNode
  /** Fallback note, e.g. reduced-motion or 3D-static notice. */
  note?: string
  children: ReactNode
}

/**
 * Standard frame for every interactive explainer:
 * title → LTR diagram frame → caption → controls → note.
 * Captions/notes are localized; the diagram itself stays direction=ltr.
 */
export function Viz({ title, caption, hint, controls, note, children }: VizProps) {
  return (
    <section className="viz" aria-label={title}>
      <h3>{title}</h3>
      <div className="viz-frame">{children}</div>
      <p className="viz-caption">{caption}</p>
      {hint && <p className="viz-caption">{hint}</p>}
      {controls && <div className="viz-controls">{controls}</div>}
      {note && <p className="viz-note">{note}</p>}
    </section>
  )
}
