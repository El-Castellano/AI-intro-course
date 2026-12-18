import { useState } from 'react'
import type { Question } from '../data/types'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'
import { renderWithGlossary } from './GlossaryTerm'

interface QuestionBlockProps {
  question: Question
  label: string
  showLabel: boolean
  done: boolean
  picked: number | null
  wrongPicks: number[]
  onChoose: (i: number) => void
}

/** One multiple-choice question with retry until correct. */
function QuestionBlock({
  question,
  label,
  showLabel,
  done,
  picked,
  wrongPicks,
  onChoose,
}: QuestionBlockProps) {
  const { t, tList } = useLang()
  const options = tList(question.options)

  return (
    <div className="check-block">
      {showLabel && <h3 className="check-sub">{label}</h3>}
      <p className="check-q">{renderWithGlossary(t(question.q))}</p>
      <div className="options" role="group" aria-label={label}>
        {options.map((opt, i) => {
          const cls =
            done && i === question.answer
              ? 'opt is-correct'
              : wrongPicks.includes(i)
                ? 'opt is-wrong'
                : 'opt'
          return (
            <button
              key={i}
              type="button"
              className={cls}
              onClick={() => onChoose(i)}
              disabled={done || wrongPicks.includes(i)}
              aria-pressed={picked === i}
            >
              {opt}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {done && (
          <div className="feedback ok">
            {picked === question.answer ? `${t(ui.correct)} ` : ''}
            {renderWithGlossary(t(question.explain))}
          </div>
        )}
        {!done && picked !== null && <div className="feedback no">{t(ui.tryAgain)}</div>}
      </div>
    </div>
  )
}

interface QuizCheckProps {
  question: Question
  /** Optional applied follow-up question. The chapter check passes when both are solved. */
  scenario?: Question
  chapterId: string
}

/**
 * Check-your-understanding questions at the end of each chapter:
 * the concept check plus (on every chapter) an applied scenario.
 * Wrong answers can be retried (heavy assessment mode); passing records progress.
 */
export function QuizCheck({ question, scenario, chapterId }: QuizCheckProps) {
  const { t } = useLang()
  const { markCheck, checks } = useProgress()
  const passed = checks.includes(chapterId)
  const [picked, setPicked] = useState<number | null>(null)
  const [wrongPicks, setWrongPicks] = useState<number[]>([])
  const [pickedS, setPickedS] = useState<number | null>(null)
  const [wrongS, setWrongS] = useState<number[]>([])

  const mainDone = passed || picked === question.answer
  const scenarioDone = !scenario || passed || pickedS === scenario.answer

  function choose(i: number) {
    if (mainDone) return
    setPicked(i)
    if (i === question.answer) {
      if (scenarioDone) markCheck(chapterId)
    } else if (!wrongPicks.includes(i)) {
      setWrongPicks((w) => [...w, i])
    }
  }

  function chooseScenario(i: number) {
    if (!scenario || scenarioDone) return
    setPickedS(i)
    if (i === scenario.answer) {
      if (mainDone) markCheck(chapterId)
    } else if (!wrongS.includes(i)) {
      setWrongS((w) => [...w, i])
    }
  }

  return (
    <section className="check" aria-labelledby={`check-${chapterId}`}>
      <h2 id={`check-${chapterId}`}>{t(ui.checkTitle)}</h2>
      <QuestionBlock
        question={question}
        label={t(ui.checkTitle)}
        showLabel={false}
        done={mainDone}
        picked={picked}
        wrongPicks={wrongPicks}
        onChoose={choose}
      />
      {scenario && (
        <QuestionBlock
          question={scenario}
          label={t(ui.scenarioTitle)}
          showLabel
          done={scenarioDone}
          picked={pickedS}
          wrongPicks={wrongS}
          onChoose={chooseScenario}
        />
      )}
      {passed && <div className="feedback ok check-complete">✓ {t(ui.chapterDone)}</div>}
    </section>
  )
}
