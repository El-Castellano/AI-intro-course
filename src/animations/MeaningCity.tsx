import { lazy, Suspense, useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useLowPower3D } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { districts } from './data'

const MeaningCity3D = lazy(() =>
  import('./MeaningCity3D').then((m) => ({ default: m.MeaningCity3D })),
)

/**
 * F: meaning-space as a 3D city (conceptual analogy, no math).
 * Low-power / reduced-motion devices get the static 2D district map instead;
 * the 2D map is also offered as a keyboard-accessible alternative to the 3D view.
 */
export function MeaningCity() {
  const lowPower = useLowPower3D()
  const { t } = useLang()
  const [show2D, setShow2D] = useState(false)

  if (lowPower || show2D) {
    return <MeaningMap2D onShow3D={lowPower ? undefined : () => setShow2D(false)} />
  }

  return (
    <Suspense
      fallback={
        <Viz title={t(ui.anim.fTitle)} caption={t(ui.anim.fCaption)}>
          <p className="viz-note">{t(ui.loading3d)}</p>
        </Viz>
      }
    >
      <MeaningCity3D onShow2D={() => setShow2D(true)} />
    </Suspense>
  )
}

/* ---------------- 2D fallback ---------------- */

function MeaningMap2D({ onShow3D }: { onShow3D?: () => void }) {
  const { t, lang } = useLang()
  const [sel, setSel] = useState<number | null>(null)
  const [active, setActive] = useState<string | null>(null)

  return (
    <Viz
      title={t(ui.anim.fTitle)}
      caption={t(ui.anim.fCaption)}
      hint={t(ui.anim.fHint)}
      note={onShow3D ? t(ui.anim.fDistricts) : `${t(ui.fallback3d)} · ${t(ui.anim.fDistricts)}`}
      controls={
        onShow3D ? (
          <button type="button" className="btn ghost" onClick={onShow3D}>
            {t(ui.show3d)}
          </button>
        ) : undefined
      }
    >
      <div className="district-map" lang={lang}>
        {districts.map((d, di) => (
          <div
            key={d.id}
            className="district-zone"
            style={{
              borderColor: d.color,
              opacity: sel === null || sel === di ? 1 : 0.4,
            }}
          >
            <span className="district-name" style={{ color: d.color }}>
              {t(d.name)}
            </span>
            <div className="district-words">
              {d.words.map((w) => (
                <button
                  key={w.en}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setSel(di)
                    setActive(`${di}:${w.en}`)
                  }}
                  aria-pressed={active === `${di}:${w.en}`}
                  style={{ borderColor: d.color }}
                >
                  {t(w)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Viz>
  )
}
