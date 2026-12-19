import { chapters } from '../content'
import { misconceptions } from '../content/assessments'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'

export function ProgressPage() {
  const { t, faNum } = useLang()
  const { visited, checks, misCleared, quizBest, reset } = useProgress()

  const visitedPct = Math.round((visited.length / chapters.length) * 100)

  return (
    <article>
      <h1>{t(ui.progressTitle)}</h1>

      <div className="card-grid">
        <div className="card">
          <h3>{t(ui.progressChapters)}</h3>
          <p className="score-big">
            {faNum(visited.length)}/{faNum(chapters.length)}
          </p>
          <div className="progress-track" style={{ width: '100%' }}>
            <div className="progress-fill" style={{ width: `${visitedPct}%` }} />
          </div>
        </div>

        <div className="card">
          <h3>{t(ui.progressChecks)}</h3>
          <p className="score-big">
            {faNum(checks.length)}/{faNum(chapters.length)}
          </p>
        </div>

        <div className="card">
          <h3>{t(ui.progressQuiz)}</h3>
          <p className="score-big">
            {quizBest ? `${faNum(quizBest.score)}/${faNum(quizBest.total)}` : `—`}
          </p>
          <p>{quizBest ? '' : t(ui.notAttempted)}</p>
        </div>

        <div className="card">
          <h3>{t(ui.progressMisconceptions)}</h3>
          <p className="score-big">
            {faNum(misCleared.length)}/{faNum(misconceptions.length)}
          </p>
        </div>
      </div>

      <div className="btn-row">
        <a className="btn" href={`#/ch/${chapters[0].meta.id}`}>
          {t(ui.home)} →
        </a>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            if (window.confirm(t(ui.resetConfirm))) reset()
          }}
        >
          {t(ui.resetProgress)}
        </button>
      </div>
    </article>
  )
}
