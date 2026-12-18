import { useEffect } from 'react'
import type { Chapter } from '../data/types'
import { chapters, chapterHref } from '../content'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useProgress } from '../state/ProgressContext'
import { BlockView } from './BlockView'
import { QuizCheck } from './QuizCheck'
import { FinalQuiz } from './FinalQuiz'
import { ExampleStrip } from './ExampleStrip'
import { ExitTicket } from './ExitTicket'
import { AnimationRenderer } from '../animations/Renderer'

/** Standard chapter template: objectives → content → explainers → quiz → nav. */
export function ChapterPage({ chapter }: { chapter: Chapter }) {
  const { t, tList, faNum } = useLang()
  const { markVisited } = useProgress()
  const { meta } = chapter

  useEffect(() => {
    markVisited(meta.id)
  }, [meta.id, markVisited])

  const idx = chapters.findIndex((c) => c.meta.id === meta.id)
  const prev = idx > 0 ? chapters[idx - 1] : null
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null

  const kicker =
    meta.num > 0
      ? `${t(ui.chapter)} ${faNum(meta.num)} · ${faNum(meta.minutes)} ${t(ui.minutes)}`
      : `${faNum(meta.minutes)} ${t(ui.minutes)}`

  return (
    <article>
      <p className="chapter-kicker">{kicker}</p>
      <h1>{t(meta.title)}</h1>
      <div className="meta-line">{t(ui.courseTitle)}</div>

      <section className="objectives" aria-labelledby={`obj-${meta.id}`}>
        <h2 id={`obj-${meta.id}`}>{t(ui.objectives)}</h2>
        <ul>
          {tList(chapter.objectives).map((o, i) => (
            <li key={i}>{o}</li>
          ))}
        </ul>
      </section>

      <BlockView blocks={chapter.blocks} />

      {meta.animations.map((a) => (
        <AnimationRenderer key={a} id={a} />
      ))}

      {meta.id === 'what-is-ai' && <ExampleStrip />}

      {meta.id === 'recap' && <FinalQuiz />}

      <QuizCheck question={chapter.check} scenario={chapter.scenario} chapterId={meta.id} />

      {meta.id === 'recap' && <ExitTicket />}

      <nav className="chapter-nav" aria-label={t(ui.chapters)}>
        {prev ? (
          <a className="btn ghost" href={chapterHref(prev.meta.id)}>
            ← {t(prev.meta.title)}
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="btn" href={chapterHref(next.meta.id)}>
            {t(next.meta.title)} →
          </a>
        ) : (
          <a className="btn" href="#/progress">
            {t(ui.progressNav)} →
          </a>
        )}
      </nav>
    </article>
  )
}
