import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'
import { finalQuiz, type QuizQuestion } from '../content/assessments'
import { renderWithGlossary } from './GlossaryTerm'

type Phase = 'intro' | 'answering' | 'results' | 'retry' | 'done'

/**
 * Final quiz (heavy mode):
 * round 1 — all 8 questions with immediate feedback;
 * round 2 — missed questions only, with the explanation as a hint;
 * the first-try score is persisted as the best score.
 */
export function FinalQuiz() {
  const { t, tList, faNum } = useLang()
  const { recordQuiz, quizBest } = useProgress()

  const [phase, setPhase] = useState<Phase>('intro')
  const [queue, setQueue] = useState<QuizQuestion[]>(finalQuiz)
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({})
  const [firstTryScore, setFirstTryScore] = useState<number | null>(null)

  const total = finalQuiz.length
  const q = queue[idx]

  function answer(i: number) {
    if (picked !== null) return
    setPicked(i)
    // First-try bookkeeping only; retry answers never change the recorded score.
    if (q && phase === 'answering') {
      const ok = i === q.answer
      setFirstTry((f) => ({ ...f, [q.id]: ok }))
    }
  }

  function next() {
    setPicked(null)
    if (idx + 1 < queue.length) {
      setIdx(idx + 1)
      return
    }
    // End of a round.
    if (phase === 'answering') {
      const score = Object.values(firstTry).filter(Boolean).length
      setFirstTryScore(score)
      recordQuiz(score, total)
      setPhase('results')
    } else {
      setPhase('done')
    }
    setIdx(0)
  }

  function start() {
    setQueue(finalQuiz)
    setIdx(0)
    setPicked(null)
    setFirstTry({})
    setFirstTryScore(null)
    setPhase('answering')
  }

  function retryMissed() {
    const missed = finalQuiz.filter((x) => !firstTry[x.id])
    setQueue(missed)
    setIdx(0)
    setPicked(null)
    setPhase('retry')
  }

  // ----- Intro -----
  if (phase === 'intro') {
    return (
      <section className="check" aria-label={t(ui.quizTitle)}>
        <h2>{t(ui.quizTitle)}</h2>
        <p>{t(ui.quizIntro)}</p>
        {quizBest && (
          <p>
            {t(ui.progressQuiz)}:{' '}
            <strong>
              {faNum(quizBest.score)}/{faNum(quizBest.total)}
            </strong>
          </p>
        )}
        <div className="btn-row">
          <button type="button" className="btn" onClick={start}>
            {t(ui.startQuiz)}
          </button>
        </div>
      </section>
    )
  }

  // ----- Answering / retry rounds -----
  if ((phase === 'answering' || phase === 'retry') && q) {
    const options = tList(q.options)
    const answered = picked !== null
    const correct = picked === q.answer
    const isLast = idx + 1 === queue.length

    return (
      <section className="check" aria-label={t(ui.quizTitle)}>
        <div className="quiz-progress-line">
          <span>
            {t(ui.questionOf)} {faNum(idx + 1)} {t(ui.of)} {faNum(queue.length)}
          </span>
          <span>
            {t(ui.yourScore)}: {faNum(Object.values(firstTry).filter(Boolean).length)}/{faNum(total)}
          </span>
        </div>

        {phase === 'retry' && (
          <p className="explain">
            {t(ui.quizRetryHint)} — {renderWithGlossary(t(q.explain))}
          </p>
        )}

        <p className="check-q">{renderWithGlossary(t(q.q))}</p>

        <div className="options" role="group" aria-label={t(ui.quizTitle)}>
          {options.map((opt, i) => {
            let cls = 'opt'
            if (answered && i === q.answer) cls = 'opt is-correct'
            else if (answered && i === picked) cls = 'opt is-wrong'
            return (
              <button
                key={i}
                type="button"
                className={cls}
                onClick={() => answer(i)}
                disabled={answered}
              >
                {opt}
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {answered && (
            <>
              <div className={`feedback ${correct ? 'ok' : 'no'}`}>
                {correct ? t(ui.correct) : t(ui.tryAgain)}
              </div>
              <p className="explain">
                <strong>{t(ui.explanation)}:</strong> {renderWithGlossary(t(q.explain))}
              </p>
              <div className="btn-row">
                <button type="button" className="btn" onClick={next}>
                  {isLast ? t(ui.seeResults) : t(ui.nextQuestion)}
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    )
  }

  // ----- Results / done -----
  const missedCount = total - (firstTryScore ?? 0)
  const score = firstTryScore ?? 0

  return (
    <section className="check" aria-label={t(ui.quizTitle)}>
      <h2>{t(ui.quizTitle)}</h2>
      <p className="score-big">
        {faNum(score)}/{faNum(total)}
      </p>
      <p>{score === total ? t(ui.quizPassed) : t(ui.quizRetryHint)}</p>

      {phase === 'results' && missedCount > 0 && (
        <div className="btn-row">
          <button type="button" className="btn" onClick={retryMissed}>
            {t(ui.retryMissed)} ({faNum(missedCount)})
          </button>
        </div>
      )}

      {(phase === 'done' || missedCount === 0) && (
        <div className="btn-row">
          <button type="button" className="btn ghost" onClick={start}>
            {t(ui.retakeQuiz)}
          </button>
        </div>
      )}
    </section>
  )
}
