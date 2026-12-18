import { useState } from 'react'
import type { Question } from '../data/types'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'
import { renderWithGlossary } from './GlossaryTerm'

/**
 * Check-your-understanding question at the end of each chapter.
 * Wrong answers can be retried (heavy assessment mode); passing records progress.
 */
export function QuizCheck({ question, chapterId }: { question: Question; chapterId: string }) {
  const { t, tList } = useLang()
  const { markCheck, checks } = useProgress()
  const passed = checks.includes(chapterId)
  const [picked, setPicked] = useState<number | null>(null)
  const [wrongPicks, setWrongPicks] = useState<number[]>([])

  const isCorrect = picked === question.answer
  const options = tList(question.options)

  function choose(i: number) {
    if (passed || isCorrect) return
    setPicked(i)
    if (i === question.answer) {
      markCheck(chapterId)
    } else if (!wrongPicks.includes(i)) {
      setWrongPicks((w) => [...w, i])
    }
  }

  return (
    <section className="check" aria-labelledby={`check-${chapterId}`}>
      <h2 id={`check-${chapterId}`}>{t(ui.checkTitle)}</h2>
      <p className="check-q">{renderWithGlossary(t(question.q))}</p>
      <div className="options" role="group" aria-label={t(ui.checkTitle)}>
        {options.map((opt, i) => {
          const revealed = passed || isCorrect
          const cls =
            revealed && i === question.answer
              ? 'opt is-correct'
              : wrongPicks.includes(i)
                ? 'opt is-wrong'
                : 'opt'
          return (
            <button
              key={i}
              type="button"
              className={cls}
              onClick={() => choose(i)}
              disabled={revealed || wrongPicks.includes(i)}
              aria-pressed={picked === i}
            >
              {opt}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {isCorrect && (
          <div className="feedback ok">
            {t(ui.correct)} {renderWithGlossary(t(question.explain))}
          </div>
        )}
        {!isCorrect && picked !== null && (
          <div className="feedback no">{t(ui.tryAgain)}</div>
        )}
        {passed && picked === null && (
          <div className="feedback ok">{t(ui.chapterDone)}</div>
        )}
      </div>
    </section>
  )
}
