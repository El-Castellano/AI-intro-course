import { useEffect, useRef, useState } from 'react'
import { LangProvider, useLang } from './i18n/LangContext'
import { ThemeProvider, useTheme } from './i18n/ThemeContext'
import { ProgressProvider, useProgress } from './state/ProgressContext'
import { chapters, chapterById, isChapterId, chapterHref } from './content'
import { ui } from './i18n/ui'
import { ChapterPage } from './components/ChapterPage'
import { GlossaryPage } from './pages/GlossaryPage'
import { ProgressPage } from './pages/ProgressPage'
import './styles.css'

type Route =
  | { kind: 'chapter'; id: string }
  | { kind: 'glossary' }
  | { kind: 'progress' }

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#/, '')
  if (hash === '/glossary') return { kind: 'glossary' }
  if (hash === '/progress') return { kind: 'progress' }
  const m = hash.match(/^\/ch\/([a-z-]+)$/)
  if (m && isChapterId(m[1])) return { kind: 'chapter', id: m[1] }
  return { kind: 'chapter', id: chapters[0].meta.id }
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash)
  useEffect(() => {
    const onHash = () => {
      // The skip link targets the in-page #main landmark, not a route.
      if (window.location.hash === '#main') return
      setRoute(parseHash())
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

function Header({ onMenu }: { onMenu: () => void }) {
  const { t, lang, setLang, faNum } = useLang()
  const { theme, toggle } = useTheme()
  const { checks } = useProgress()
  const pct = Math.round((checks.length / chapters.length) * 100)

  return (
    <header className="site-header">
      <button className="icon-btn menu-toggle" onClick={onMenu} aria-label={t(ui.menu)}>
        ☰
      </button>
      <a className="site-title" href="#/">
        {t(ui.siteTitle)}
      </a>
      <div className="header-spacer" />
      <div className="header-progress" aria-hidden="true">
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span>{faNum(pct)}%</span>
      </div>
      <button
        className="icon-btn"
        onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
        aria-label={t(ui.languageLabel)}
        lang={lang === 'en' ? 'fa' : 'en'}
      >
        {t(ui.switchLang)}
      </button>
      <button
        className="icon-btn"
        onClick={toggle}
        aria-label={theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)}
        title={theme === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark)}
      >
        {theme === 'dark' ? '☀' : '☾'}
      </button>
    </header>
  )
}

function Sidebar({ route, open, onClose }: { route: Route; open: boolean; onClose: () => void }) {
  const { t, faNum } = useLang()
  const { checks } = useProgress()
  const currentId = route.kind === 'chapter' ? route.id : ''

  return (
    <>
      {open && (
        <button className="scrim" aria-label={t(ui.closeMenu)} onClick={onClose} data-testid="scrim" />
      )}
      <nav
        className={`sidebar${open ? ' open' : ''}`}
        aria-label={t(ui.chapters)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose()
        }}
      >
        <div className="nav-group-label">{t(ui.home)}</div>
        <a
          className="nav-link"
          href={chapterHref(chapters[0].meta.id)}
          aria-current={currentId === chapters[0].meta.id ? 'page' : undefined}
          onClick={onClose}
        >
          <span className="nav-num">{faNum(0)}</span>
          {t(chapters[0].meta.title)}
          {checks.includes(chapters[0].meta.id) && <span className="done-dot" aria-label={t(ui.chapterDone)}>✓</span>}
        </a>

        <div className="nav-group-label">{t(ui.chapters)}</div>
        {chapters.slice(1).map((ch) => (
          <a
            key={ch.meta.id}
            className="nav-link"
            href={chapterHref(ch.meta.id)}
            aria-current={currentId === ch.meta.id ? 'page' : undefined}
            onClick={onClose}
          >
            <span className="nav-num">{faNum(ch.meta.num)}</span>
            {t(ch.meta.title)}
            {checks.includes(ch.meta.id) && <span className="done-dot" aria-label={t(ui.chapterDone)}>✓</span>}
          </a>
        ))}

        <div className="nav-group-label">{t(ui.reference)}</div>
        <a
          className="nav-link"
          href="#/glossary"
          aria-current={route.kind === 'glossary' ? 'page' : undefined}
          onClick={onClose}
        >
          {t(ui.glossaryNav)}
        </a>
        <a
          className="nav-link"
          href="#/progress"
          aria-current={route.kind === 'progress' ? 'page' : undefined}
          onClick={onClose}
        >
          {t(ui.progressNav)}
        </a>
      </nav>
    </>
  )
}

function Shell() {
  const route = useRoute()
  const { t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)

  // Route change: close drawer, scroll to top, move focus to main content.
  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    mainRef.current?.focus({ preventScroll: true })
  }, [route])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          mainRef.current?.focus()
        }}
      >
        {t(ui.skipToContent)}
      </a>
      <Header onMenu={() => setMenuOpen((v) => !v)} />
      <div className="shell">
        <Sidebar route={route} open={menuOpen} onClose={() => setMenuOpen(false)} />
        <main id="main" ref={mainRef} tabIndex={-1}>
          {route.kind === 'chapter' && <ChapterPage chapter={chapterById(route.id)!} />}
          {route.kind === 'glossary' && <GlossaryPage />}
          {route.kind === 'progress' && <ProgressPage />}
        </main>
      </div>
      <footer className="site-footer">{t(ui.courseTitle)}</footer>
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <ProgressProvider>
          <Shell />
        </ProgressProvider>
      </LangProvider>
    </ThemeProvider>
  )
}
