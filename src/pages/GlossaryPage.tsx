import { useState } from 'react'
import { glossary } from '../content'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { renderWithGlossary } from '../components/GlossaryTerm'

export function GlossaryPage() {
  const { t, lang } = useLang()
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const entries = glossary.filter(
    (g) =>
      q === '' ||
      g.term.en.toLowerCase().includes(q) ||
      g.term.fa.includes(query.trim()) ||
      g.def.en.toLowerCase().includes(q) ||
      g.def.fa.includes(query.trim()),
  )

  return (
    <article>
      <h1>{t(ui.glossaryTitle)}</h1>
      <p className="meta-line">{t(ui.glossaryHint)}</p>

      <label className="sr-only" htmlFor="glossary-search">
        {t(ui.glossarySearch)}
      </label>
      <input
        id="glossary-search"
        className="glossary-search"
        type="search"
        placeholder={t(ui.glossarySearch)}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {entries.length === 0 && <p>{t(ui.noResults)}</p>}

      <dl>
        {entries.map((g) => (
          <div className="glossary-entry" key={g.id}>
            <dt lang={lang}>{t(g.term)}</dt>
            <dd>{renderWithGlossary(t(g.def))}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
