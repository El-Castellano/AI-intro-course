/**
 * Lightweight content smoke check (run with `npm run smoke`).
 * Loads the real TypeScript modules through Vite so CI catches broken
 * bilingual parity, bad answer keys, orphan glossary entries, and glossary
 * links that point nowhere — before deploying.
 */
import { createServer } from 'vite'

const errors = []
const fail = (msg) => errors.push(msg)

const isText = (v) => typeof v === 'string' && v.trim().length > 0

function checkBi(value, path) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail(`${path}: expected { en, fa }`)
    return
  }
  for (const lang of ['en', 'fa']) {
    if (!isText(value[lang])) fail(`${path}.${lang}: missing or empty string`)
  }
}

function checkBiList(value, path, { min = 1 } = {}) {
  if (!value || !Array.isArray(value.en) || !Array.isArray(value.fa)) {
    fail(`${path}: expected parallel { en: string[], fa: string[] }`)
    return
  }
  if (value.en.length !== value.fa.length) {
    fail(`${path}: en has ${value.en.length} items, fa has ${value.fa.length}`)
  }
  if (value.en.length < min) fail(`${path}: expected at least ${min} item(s)`)
  for (const lang of ['en', 'fa']) {
    value[lang].forEach((s, i) => {
      if (!isText(s)) fail(`${path}.${lang}[${i}]: missing or empty string`)
    })
  }
}

function walkStrings(value, path, cb) {
  if (typeof value === 'string') cb(value, path)
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${path}[${i}]`, cb))
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walkStrings(v, path ? `${path}.${k}` : k, cb)
  }
}

function checkQuestion(q, path, glossaryIds, links, answers) {
  if (!q || typeof q !== 'object') {
    fail(`${path}: missing question`)
    return
  }
  checkBi(q.q, `${path}.q`)
  checkBiList(q.options, `${path}.options`, { min: 4 })
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options?.en?.length ?? 0)) {
    fail(`${path}.answer: index ${q.answer} out of range`)
  } else {
    answers.push(q.answer)
  }
  checkBi(q.explain, `${path}.explain`)
  for (const field of ['q', 'explain']) {
    for (const lang of ['en', 'fa']) {
      const text = q[field]?.[lang]
      if (typeof text === 'string') countLinks(text, `${path}.${field}.${lang}`, glossaryIds, links)
    }
  }
  for (const lang of ['en', 'fa']) {
    for (const opt of q.options?.[lang] ?? []) countLinks(opt, `${path}.options`, glossaryIds, links)
  }
}

const LINK_RE = /\{\{([a-z0-9-]+)\}\}/g
function countLinks(text, path, glossaryIds, links) {
  for (const m of text.matchAll(LINK_RE)) {
    const id = m[1]
    if (!glossaryIds.has(id)) fail(`${path}: unknown glossary id {{${id}}}`)
    else links.set(id, (links.get(id) ?? 0) + 1)
  }
}

function checkUiLeaves(value, path) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => checkUiLeaves(v, `${path}[${i}]`))
    return
  }
  if (value && typeof value === 'object') {
    if ('en' in value || 'fa' in value) {
      checkBi(value, path)
      return
    }
    for (const [k, v] of Object.entries(value)) checkUiLeaves(v, `${path}.${k}`)
    return
  }
  fail(`${path}: expected a bilingual { en, fa } leaf, got ${typeof value}`)
}

// configFile off: only Vite's TS transform is needed, not the app's plugin/dev
// dep scan (which would otherwise try to crawl index.html in the background).
const server = await createServer({
  appType: 'custom',
  configFile: false,
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
})

try {
  const [content, assessments, examplesMod, exitMod, uiMod, anim] = await Promise.all([
    server.ssrLoadModule('/src/content/index.ts'),
    server.ssrLoadModule('/src/content/assessments.ts'),
    server.ssrLoadModule('/src/content/examples.ts'),
    server.ssrLoadModule('/src/content/exitTicket.ts'),
    server.ssrLoadModule('/src/i18n/ui.ts'),
    server.ssrLoadModule('/src/animations/data.ts'),
  ])

  const { chapters, glossary } = content
  const { finalQuiz, misconceptions } = assessments
  const { exampleItems } = examplesMod
  const { exitTicket } = exitMod
  const { ui } = uiMod

  const glossaryIds = new Set()
  for (const g of glossary) {
    if (!isText(g.id)) fail(`glossary: entry without id`)
    else if (glossaryIds.has(g.id)) fail(`glossary: duplicate id "${g.id}"`)
    else glossaryIds.add(g.id)
    checkBi(g.term, `glossary.${g.id}.term`)
    checkBi(g.def, `glossary.${g.id}.def`)
  }

  const links = new Map()
  const answers = []
  const chapterIds = new Set()

  for (const ch of chapters) {
    const id = ch.meta?.id
    const path = `chapter.${id}`
    if (!isText(id)) fail('chapter: missing meta.id')
    else if (chapterIds.has(id)) fail(`chapter: duplicate id "${id}"`)
    else chapterIds.add(id)
    if (!Number.isInteger(ch.meta?.num) || ch.meta.num < 0) fail(`${path}.meta.num: invalid`)
    if (!(ch.meta?.minutes > 0)) fail(`${path}.meta.minutes: invalid`)
    checkBi(ch.meta?.title, `${path}.meta.title`)
    if (!Array.isArray(ch.meta?.animations)) fail(`${path}.meta.animations: expected array`)

    checkBiList(ch.objectives, `${path}.objectives`)

    if (!Array.isArray(ch.blocks)) {
      fail(`${path}.blocks: expected array`)
    } else {
      ch.blocks.forEach((b, i) => {
        const bp = `${path}.blocks[${i}]`
        switch (b?.t) {
          case 'h':
          case 'p':
          case 'key':
          case 'analogy':
          case 'note':
            checkBi(b.text, `${bp}.text`)
            break
          case 'ul':
            checkBiList(b.items, `${bp}.items`)
            break
          case 'table': {
            if (!Array.isArray(b.head) || b.head.length < 2) {
              fail(`${bp}.head: expected at least 2 column headers`)
            } else {
              b.head.forEach((cell, c) => checkBi(cell, `${bp}.head[${c}]`))
            }
            if (!Array.isArray(b.rows) || b.rows.length === 0) {
              fail(`${bp}.rows: expected at least one row`)
            } else {
              b.rows.forEach((row, r) => {
                if (!Array.isArray(row) || row.length !== b.head.length) {
                  fail(`${bp}.rows[${r}]: expected ${b.head.length} cells, got ${row?.length}`)
                  return
                }
                row.forEach((cell, c) => checkBi(cell, `${bp}.rows[${r}][${c}]`))
              })
            }
            break
          }
          default:
            fail(`${bp}: unknown block type "${b?.t}"`)
        }
      })
    }

    checkQuestion(ch.check, `${path}.check`, glossaryIds, links, answers)
    if (ch.scenario) checkQuestion(ch.scenario, `${path}.scenario`, glossaryIds, links, answers)

    walkStrings(ch, path, (text, p) => {
      if (p.includes('.meta.')) return
      countLinks(text, p, glossaryIds, links)
    })
  }

  if (chapters.length !== 8) fail(`chapters: expected 8, got ${chapters.length}`)
  if (chapterIds.size !== chapters.length) fail('chapters: ids are not unique')

  // Orphan glossary entries are dead weight: every entry should be reachable from prose.
  for (const id of glossaryIds) {
    if (!links.get(id)) fail(`glossary: "${id}" is never linked from content`)
  }

  // Final quiz shape + bilingual parity.
  if (!Array.isArray(finalQuiz) || finalQuiz.length !== 8) {
    fail(`finalQuiz: expected 8 questions, got ${finalQuiz?.length}`)
  } else {
    const quizIds = new Set()
    finalQuiz.forEach((q, i) => {
      if (!isText(q.id)) fail(`finalQuiz[${i}].id: missing`)
      else if (quizIds.has(q.id)) fail(`finalQuiz[${i}].id: duplicate "${q.id}"`)
      else quizIds.add(q.id)
      checkQuestion(q, `finalQuiz[${i}]`, glossaryIds, links, answers)
    })
  }

  // Answer keys should vary across all graded questions.
  const dist = [0, 1, 2, 3].map((i) => answers.filter((a) => a === i).length)
  if (dist.some((n) => n === 0)) fail(`answers: an option index is never correct (${dist.join('/')})`)
  const total = answers.length
  if (Math.max(...dist) > total * 0.5) fail(`answers: one index dominates (${dist.join('/')})`)

  // Misconceptions, quick-classify strip, exit ticket.
  if (!Array.isArray(misconceptions) || misconceptions.length === 0) {
    fail('misconceptions: expected at least one card')
  } else {
    const ids = new Set()
    misconceptions.forEach((m, i) => {
      if (!isText(m.id)) fail(`misconceptions[${i}].id: missing`)
      else if (ids.has(m.id)) fail(`misconceptions[${i}].id: duplicate "${m.id}"`)
      else ids.add(m.id)
      checkBi(m.myth, `misconceptions.${m.id}.myth`)
      checkBi(m.truth, `misconceptions.${m.id}.truth`)
    })
  }

  if (!Array.isArray(exampleItems) || exampleItems.length === 0) {
    fail('examples: expected items')
  } else {
    const ids = new Set()
    const cats = new Set(['deterministic', 'scientific', 'generative'])
    exampleItems.forEach((ex, i) => {
      if (!isText(ex.id)) fail(`examples[${i}].id: missing`)
      else if (ids.has(ex.id)) fail(`examples[${i}].id: duplicate "${ex.id}"`)
      else ids.add(ex.id)
      checkBi(ex.label, `examples.${ex.id}.label`)
      checkBi(ex.why, `examples.${ex.id}.why`)
      if (!cats.has(ex.cat)) fail(`examples.${ex.id}.cat: invalid "${ex.cat}"`)
    })
  }

  if (!exitTicket || !Array.isArray(exitTicket.prompts) || exitTicket.prompts.length !== 3) {
    fail(`exitTicket: expected 3 prompts, got ${exitTicket?.prompts?.length}`)
  } else {
    checkBi(exitTicket.title, 'exitTicket.title')
    checkBi(exitTicket.intro, 'exitTicket.intro')
    const ids = new Set()
    exitTicket.prompts.forEach((p, i) => {
      if (!isText(p.id)) fail(`exitTicket.prompts[${i}].id: missing`)
      else if (ids.has(p.id)) fail(`exitTicket.prompts[${i}].id: duplicate "${p.id}"`)
      else ids.add(p.id)
      checkBi(p.prompt, `exitTicket.${p.id}.prompt`)
      checkBi(p.answer, `exitTicket.${p.id}.answer`)
    })
  }

  // Every UI string must exist in both languages.
  checkUiLeaves(ui, 'ui')

  // Animation data parity + shape.
  anim.tokenCandidates.forEach((c, i) => {
    checkBi(c.word, `anim.tokenCandidates[${i}].word`)
    if (!(c.weight > 0)) fail(`anim.tokenCandidates[${i}].weight: must be > 0`)
  })
  for (const lang of ['en', 'fa']) {
    const sent = anim.tokenSentenceStart[lang]
    if (!Array.isArray(sent) || sent.length === 0 || sent.some((t) => !isText(t))) {
      fail(`anim.tokenSentenceStart.${lang}: expected non-empty string array`)
    }
    const spot = anim.spotlightSentence[lang]
    if (!spot || !Array.isArray(spot.tokens) || !Array.isArray(spot.groups)) {
      fail(`anim.spotlightSentence.${lang}: expected { tokens, groups }`)
    } else if (spot.tokens.length !== spot.groups.length) {
      fail(
        `anim.spotlightSentence.${lang}: ${spot.tokens.length} tokens vs ${spot.groups.length} groups`,
      )
    } else if (spot.groups.some((g) => !Number.isInteger(g) || g < 0 || g > 3)) {
      fail(`anim.spotlightSentence.${lang}.groups: invalid group index`)
    }
  }
  anim.eras.forEach((e, i) => {
    checkBi(e.label, `anim.eras[${i}].label`)
    checkBi(e.who, `anim.eras[${i}].who`)
    if (typeof e.agency !== 'number') fail(`anim.eras[${i}].agency: expected number`)
  })
  anim.loopStages.forEach((s, i) => checkBi(s.text, `anim.loopStages[${i}].text`))
  anim.thoughtSteps.forEach((s, i) => checkBi(s, `anim.thoughtSteps[${i}]`))
  anim.districts.forEach((d, i) => {
    if (!isText(d.id)) fail(`anim.districts[${i}].id: missing`)
    checkBi(d.name, `anim.districts[${i}].name`)
    if (!Array.isArray(d.words) || d.words.length === 0) {
      fail(`anim.districts[${i}].words: expected non-empty array`)
    } else d.words.forEach((w, wi) => checkBi(w, `anim.districts[${i}].words[${wi}]`))
  })
  const pointIds = new Set()
  anim.inspectionPoints.forEach((p, i) => {
    if (!isText(p.id) || pointIds.has(p.id)) fail(`anim.inspectionPoints[${i}].id: invalid/duplicate`)
    else pointIds.add(p.id)
    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) {
      fail(`anim.inspectionPoints[${i}]: x/z must be finite numbers`)
    }
  })
  if (!Array.isArray(anim.spaceDotColors) || anim.spaceDotColors.length < 2 || anim.spaceDotColors.some((c) => !/^#[0-9a-f]{6}$/i.test(c))) {
    fail('anim.spaceDotColors: expected at least 2 hex colors')
  }
  const dotIds = new Set()
  if (!Array.isArray(anim.spaceDots) || anim.spaceDots.length === 0) {
    fail('anim.spaceDots: expected non-empty array')
  } else {
    anim.spaceDots.forEach((d, i) => {
      if (!isText(d.id) || dotIds.has(d.id)) fail(`anim.spaceDots[${i}].id: invalid/duplicate`)
      else dotIds.add(d.id)
      if (!Number.isInteger(d.group) || d.group < 0 || d.group >= (anim.spaceDotColors?.length ?? 0)) {
        fail(`anim.spaceDots[${i}].group: invalid group index`)
      }
      for (const field of ['start', 'end']) {
        const arr = d[field]
        if (!Array.isArray(arr) || arr.length !== 3 || arr.some((n) => !Number.isFinite(n))) {
          fail(`anim.spaceDots[${i}].${field}: expected [x, y, z]`)
        }
      }
    })
  }
  if (!Array.isArray(anim.inferencePath) || anim.inferencePath.length < 2) {
    fail('anim.inferencePath: expected at least 2 dot ids')
  } else {
    const seenPath = new Set()
    anim.inferencePath.forEach((id, i) => {
      if (!dotIds.has(id)) fail(`anim.inferencePath[${i}]: unknown dot "${id}"`)
      if (seenPath.has(id)) fail(`anim.inferencePath[${i}]: duplicate dot "${id}"`)
      seenPath.add(id)
    })
  }
  if (
    !anim.scatterTiming ||
    !(anim.scatterTiming.trainMs > 0) ||
    !(anim.scatterTiming.staggerMs > 0) ||
    !(anim.scatterTiming.inferMs > 0)
  ) {
    fail('anim.scatterTiming: expected positive trainMs/staggerMs/inferMs')
  }
  for (const kind of ['deterministic', 'scientific', 'generative']) {
    const ex = anim.kindExamples[kind]
    if (!ex) {
      fail(`anim.kindExamples.${kind}: missing`)
      continue
    }
    for (const field of ['input', 'machine', 'machineSub', 'output']) {
      checkBi(ex[field], `anim.kindExamples.${kind}.${field}`)
    }
  }
  for (const [id, label] of Object.entries(anim.shortLabels)) {
    checkBi(label, `anim.shortLabels.${id}`)
  }

  // Farsi typography guard: Latin technical nouns take a ZWNJ before suffix ها.
  const ZWNJ_SPLIT =
    /(Skill|environment|Language Model|model|token|chunk|prompt|context|chatbot|agent|loop|mode|modes|tool|tools)\s+(?:ها|های|هایی|هایم|هایت|هایش)/i
  const allSources = [
    ['chapters', chapters],
    ['glossary', glossary],
    ['misconceptions', misconceptions],
    ['finalQuiz', finalQuiz],
    ['examples', exampleItems],
    ['exitTicket', exitTicket],
    ['ui', ui],
  ]
  for (const [name, source] of allSources) {
    walkStrings(source, name, (text, path) => {
      if (ZWNJ_SPLIT.test(text)) fail(`${path}: Latin noun + suffix "ها" needs a ZWNJ (U+200C)`)
      if (/modes عامل/.test(text)) fail(`${path}: ungrammatical "modes عامل"`)
    })
  }

  if (errors.length === 0) {
    console.log(
      `smoke OK — ${chapters.length} chapters, ${glossaryIds.size} glossary terms (all linked), ` +
        `${answers.length} graded questions (answers ${dist.join('/')}).`,
    )
  }
} catch (err) {
  fail(`smoke crashed: ${err?.stack ?? err}`)
} finally {
  await server.close()
}

if (errors.length > 0) {
  console.error(`smoke FAILED (${errors.length}):`)
  for (const e of errors) console.error(` - ${e}`)
  process.exitCode = 1
}
