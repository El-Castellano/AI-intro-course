import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useReducedMotion } from '../hooks/useMotion'
import { Viz } from '../components/Viz'
import { kindExamples } from './data'

type Kind = 'deterministic' | 'scientific' | 'generative'

/** H (2D): toggle between the three machines people call “AI”. */
export function ThreeKindsAI() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const [kind, setKind] = useState<Kind>('deterministic')
  const ex = kindExamples[kind]

  const tabs: { id: Kind; label: string }[] = [
    { id: 'deterministic', label: t(ui.anim.hDeterministic) },
    { id: 'scientific', label: t(ui.anim.hScientific) },
    { id: 'generative', label: t(ui.anim.hGenerative) },
  ]

  return (
    <Viz
      title={t(ui.anim.hTitle)}
      caption={t(ui.anim.hCaption)}
      note={reduced ? t(ui.reducedMotion) : undefined}
      controls={
        <div className="seg" role="group" aria-label={t(ui.anim.hTitle)}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={kind === tab.id}
              onClick={() => setKind(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flow" lang={lang}>
        <div className="flow-box">
          <span className="flow-tag">{t(ui.anim.hInput)}</span>
          <p>{t(ex.input)}</p>
        </div>
        <div className={`flow-arrow${reduced ? '' : ' moving'}`} aria-hidden="true">
          <span className="packet" />
        </div>
        <div className="flow-box machine">
          <span className="flow-tag">{t(ui.anim.hMachine)}</span>
          <p>
            <strong>{t(ex.machine)}</strong>
          </p>
          <p className="flow-sub">{t(ex.machineSub)}</p>
        </div>
        <div className={`flow-arrow${reduced ? '' : ' moving'}`} aria-hidden="true">
          <span className="packet" />
        </div>
        <div className="flow-box">
          <span className="flow-tag">{t(ui.anim.hOutput)}</span>
          <p>{t(ex.output)}</p>
        </div>
      </div>
    </Viz>
  )
}
