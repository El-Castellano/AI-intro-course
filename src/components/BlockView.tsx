import type { Block } from '../data/types'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { renderWithGlossary } from './GlossaryTerm'

/** Renders a chapter's content blocks in the active language. */
export function BlockView({ blocks }: { blocks: Block[] }) {
  const { t, tList } = useLang()

  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h':
            return <h2 key={i}>{renderWithGlossary(t(b.text))}</h2>
          case 'p':
            return <p key={i}>{renderWithGlossary(t(b.text))}</p>
          case 'ul':
            return (
              <ul key={i}>
                {tList(b.items).map((item, j) => (
                  <li key={j}>{renderWithGlossary(item)}</li>
                ))}
              </ul>
            )
          case 'key':
            return (
              <aside className="callout key" key={i}>
                <span className="callout-label">{t(ui.keyIdea)}</span>
                {renderWithGlossary(t(b.text))}
              </aside>
            )
          case 'analogy':
            return (
              <aside className="callout analogy" key={i}>
                <span className="callout-label">{t(ui.analogyLabel)}</span>
                {renderWithGlossary(t(b.text))}
              </aside>
            )
          case 'note':
            return (
              <aside className="callout note" key={i}>
                <span className="callout-label">{t(ui.noteLabel)}</span>
                {renderWithGlossary(t(b.text))}
              </aside>
            )
          case 'table':
            return (
              <div className="table-wrap" key={i}>
                <table className="content-table">
                  <thead>
                    <tr>
                      {b.head.map((cell, j) => (
                        <th key={j} scope="col">
                          {renderWithGlossary(t(cell))}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              {renderWithGlossary(t(cell))}
                            </th>
                          ) : (
                            <td key={c}>{renderWithGlossary(t(cell))}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}
